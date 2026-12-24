/** Compressed messages of Home Assistant's `subscribe_entities` websocket command. */
export interface EntityDiff {
  '+'?: { s?: string; a?: Record<string, unknown>; c?: string | Record<string, unknown>; lc?: number; lu?: number };
  '-'?: { a?: string[] };
}
export interface EntitiesMessage {
  a?: Record<string, unknown>;
  r?: string[];
  c?: Record<string, EntityDiff>;
}

const asContext = (c: string | Record<string, unknown>) => (typeof c === 'string' ? { id: c } : c);

/** Combine two consecutive diffs of one entity into a single equivalent diff. */
export function mergeDiff(first: EntityDiff, second: EntityDiff): EntityDiff {
  const plus = { ...first['+'] };
  const next = second['+'] ?? {};
  const added: Record<string, unknown> = { ...plus.a };
  const removed = new Set(first['-']?.a ?? []);

  if (next.s !== undefined) plus.s = next.s;
  if (next.c) plus.c = plus.c ? { ...asContext(plus.c), ...asContext(next.c) } : next.c;
  if (next.lc) {
    plus.lc = next.lc;
    delete plus.lu;
  } else if (next.lu) {
    // The frontend ignores `lu` next to `lc`; last_updated then lags until the next change
    plus.lu = next.lu;
  }
  for (const [key, value] of Object.entries(next.a ?? {})) {
    added[key] = value;
    removed.delete(key);
  }
  for (const key of second['-']?.a ?? []) {
    delete added[key];
    removed.add(key);
  }

  delete plus.a;
  if (Object.keys(added).length) plus.a = added;
  const out: EntityDiff = {};
  if (Object.keys(plus).length) out['+'] = plus;
  if (removed.size) out['-'] = { a: [...removed] };
  return out;
}
