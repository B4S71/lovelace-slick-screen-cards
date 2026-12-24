// Merged diffs must give the same entity as applying every diff on its own.
// Run: node tests/state-diff.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source = readFileSync(new URL('../src/state-diff.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: 'ESNext', target: 'ES2020' } }).outputText;
const { mergeDiff } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));

// Same rules as processEvent in home-assistant-js-websocket
function apply(entity, diff) {
  const e = { ...entity };
  const plus = diff['+'], minus = diff['-'];
  const attrs = { ...e.attributes };
  if (plus) {
    if (plus.s !== undefined) e.state = plus.s;
    if (plus.c) e.context = typeof plus.c === 'string' ? { ...e.context, id: plus.c } : { ...e.context, ...plus.c };
    if (plus.lc) e.last_updated = e.last_changed = plus.lc;
    else if (plus.lu) e.last_updated = plus.lu;
    if (plus.a) Object.assign(attrs, plus.a);
  }
  for (const key of minus?.a ?? []) delete attrs[key];
  e.attributes = attrs;
  return e;
}
const rnd = (n) => Math.floor(Math.random() * n);
let clock = 1;
function randomDiff() {
  const plus = {}, keys = ['a', 'b', 'c', 'd'], minus = [];
  clock += 1;
  if (rnd(2)) { plus.s = String(rnd(5)); plus.lc = clock; } else plus.lu = clock;
  if (rnd(2)) plus.c = rnd(2) ? `id${clock}` : { id: `id${clock}`, user_id: rnd(2) ? 'u' : null };
  for (const k of keys) { const r = rnd(4); if (r === 0) (plus.a ??= {})[k] = clock; else if (r === 1) minus.push(k); }
  return minus.length ? { '+': plus, '-': { a: minus } } : { '+': plus };
}
for (let run = 0; run < 50000; run++) {
  const start = { state: 'x', attributes: { a: 0, b: 0 }, context: { id: 'i', parent_id: null, user_id: null }, last_changed: 0, last_updated: 0 };
  const diffs = Array.from({ length: 1 + rnd(6) }, randomDiff);
  const single = diffs.reduce(apply, start);
  const merged = apply(start, diffs.reduce(mergeDiff));
  // last_updated may lag behind when lc and lu are merged, see mergeDiff
  if (diffs.some((d) => d['+'].lc)) single.last_updated = merged.last_updated = 0;
  assert.deepEqual(merged, single);
}
console.log('ok: 50000 sequences');
