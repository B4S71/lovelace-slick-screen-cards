/**
 * Optional helper resource for weak wall panels, separate from the cards.
 *
 * The frontend copies its complete state object for every websocket message.
 * With thousands of entities that costs ~12 ms each on an RK3566 panel, many
 * times per second. This module bundles the messages instead: changes of
 * entities used by the open dashboard are delivered after FAST_MS, all others
 * with the next delivery, at the latest after SLOW_MS. Nothing is dropped.
 *
 * Only active when the user agent contains the `ua` query parameter:
 *   /local/.../slick-state-batcher.js?ua=MY-PANEL-MODEL
 * Relies on frontend internals; if they change it leaves everything untouched.
 */
import { collectConfigEntityIds } from './hass-utils';
import { mergeDiff, type EntitiesMessage, type EntityDiff } from './state-diff';

const FAST_MS = 150;
const SLOW_MS = 5000;
const TAG = '[slick-state-batcher]';

type Callback = (message: EntitiesMessage) => void;

let cachedConfig: unknown;
let cachedIds = new Set<string>();

/** Entities of the open dashboard, or undefined when no dashboard is shown. */
function dashboardEntities(): Set<string> | undefined {
  const main = document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main');
  const panel = main?.shadowRoot?.querySelector('ha-panel-lovelace') as any;
  const config = panel?.lovelace?.config;
  if (!config) return undefined;
  if (config !== cachedConfig) {
    cachedConfig = config;
    cachedIds = collectConfigEntityIds(config);
  }
  return cachedIds;
}

class Batcher {
  static stats = { received: 0, delivered: 0 };
  private _pending = new Map<string, EntityDiff>();
  private _timer?: number;
  private _due = Infinity;

  constructor(private _deliver: Callback) {}

  receive = (message: EntitiesMessage): void => {
    Batcher.stats.received += 1;
    if (message.a || message.r) {
      // Entities added or removed, or the initial snapshot: keep the order
      this.flush();
      this._send(message);
      return;
    }
    const relevant = dashboardEntities();
    let urgent = !relevant;
    for (const [entityId, diff] of Object.entries(message.c ?? {})) {
      const previous = this._pending.get(entityId);
      this._pending.set(entityId, previous ? mergeDiff(previous, diff) : diff);
      if (relevant?.has(entityId)) urgent = true;
    }
    this._schedule(urgent ? FAST_MS : SLOW_MS);
  };

  flush = (): void => {
    window.clearTimeout(this._timer);
    this._due = Infinity;
    if (!this._pending.size) return;
    const changes = Object.fromEntries(this._pending);
    this._pending.clear();
    this._send({ c: changes });
  };

  /** Connection lost: a full snapshot follows, old diffs must not reach it. */
  discard(): void {
    window.clearTimeout(this._timer);
    this._due = Infinity;
    this._pending.clear();
  }

  private _send(message: EntitiesMessage): void {
    Batcher.stats.delivered += 1;
    this._deliver(message);
  }

  private _schedule(delay: number): void {
    const due = Date.now() + delay;
    if (due >= this._due) return;
    this._due = due;
    window.clearTimeout(this._timer);
    this._timer = window.setTimeout(this.flush, delay);
  }
}

async function install(): Promise<void> {
  const { conn } = (await (window as any).hassConnection) ?? {};
  if (!(conn?.commands instanceof Map) || typeof conn.subscribeMessage !== 'function') {
    console.warn(TAG, 'unknown frontend internals, inactive');
    return;
  }

  const original = conn.subscribeMessage;
  let current: Batcher | undefined;
  const wrap = (callback: Callback): Callback => {
    current?.discard();
    current = new Batcher(callback);
    return current.receive;
  };

  // The subscription already exists. Its request is only known to the closure
  // that repeats it after a reconnect, so call that one against a probe.
  let found = false;
  try {
    for (const command of conn.commands.values()) {
      if (typeof command?.subscribe !== 'function' || typeof command.callback !== 'function') continue;
      let type: string | undefined;
      conn.subscribeMessage = (_callback: Callback, message: { type?: string }) => {
        type = message?.type;
        return Promise.resolve(() => undefined);
      };
      command.subscribe();
      if (type === 'subscribe_entities') {
        command.callback = wrap(command.callback);
        found = true;
        break;
      }
    }
  } finally {
    conn.subscribeMessage = original;
  }
  if (!found) {
    console.warn(TAG, 'entity subscription not found, inactive');
    return;
  }

  // Reconnects subscribe again with the unwrapped callback
  conn.subscribeMessage = function (this: unknown, callback: Callback, message: { type?: string; entity_ids?: unknown }, ...rest: unknown[]) {
    const isMain = message?.type === 'subscribe_entities' && !message.entity_ids;
    return original.call(conn, isMain ? wrap(callback) : callback, message, ...rest);
  };
  conn.addEventListener('disconnected', () => current?.discard());
  (window as any).slickStateBatcher = { stats: Batcher.stats, flush: () => current?.flush() };
  console.info(TAG, 'active');
}

const ua = new URL(import.meta.url).searchParams.get('ua');
if (ua && navigator.userAgent.includes(ua) && !(window as any).slickStateBatcher) {
  install().catch((err) => console.warn(TAG, err));
}
