import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { SourceTextModule, createContext } from 'node:vm';

async function fixture() {
  let time = 0;
  let tick = () => {};
  let intervalCleared = false;
  const doc = new EventTarget() as EventTarget & {
    hidden: boolean;
    hasFocus: () => boolean;
    querySelectorAll: () => unknown[];
    documentElement: { scrollHeight: number };
  };
  const win = new EventTarget() as EventTarget & {
    scrollY: number;
    setInterval: (callback: () => void) => number;
    clearInterval: () => void;
  };
  const target = {
    dataset: {
      analyticsProduct: 'immunocal-original',
      analyticsName: 'Immunocal Original',
    },
    hidden: false,
    closest(selector: string) {
      return selector === '[data-analytics-section]'
        ? { dataset: { analyticsSection: 'catalog_products' } }
        : this.hidden
          ? {}
          : null;
    },
    getBoundingClientRect: () => ({
      top: 100,
      bottom: 500,
      left: 0,
      right: 300,
      height: 400,
      width: 300,
    }),
  };
  doc.hidden = false;
  doc.hasFocus = () => !doc.hidden;
  doc.querySelectorAll = () => [target];
  doc.documentElement = { scrollHeight: 1800 };
  win.scrollY = 0;
  win.setInterval = (callback) => {
    tick = callback;
    return 1;
  };
  win.clearInterval = () => {
    intervalCleared = true;
  };
  const context = createContext({
    AbortController,
    performance: { now: () => time },
    document: doc,
    window: win,
    innerWidth: 1440,
    innerHeight: 900,
  });
  const core = new SourceTextModule(
    stripTypeScriptTypes(
      await readFile(
        new URL('../src/lib/analytics/core.ts', import.meta.url),
        'utf8',
      ),
    ),
    { context },
  );
  const engagement = new SourceTextModule(
    stripTypeScriptTypes(
      await readFile(
        new URL('../src/lib/analytics/engagement.ts', import.meta.url),
        'utf8',
      ),
    ),
    { context },
  );
  await engagement.link(async () => core);
  await engagement.evaluate();
  const events: { event: string; params: Record<string, unknown> }[] = [];
  const api =
    engagement.namespace as typeof import('../src/lib/analytics/engagement');
  const stop = api.startEngagementTracking(
    (event: string, params: Record<string, unknown> = {}) =>
      events.push({ event, params }),
  );
  return {
    doc,
    win,
    target,
    events,
    stop,
    cleared: () => intervalCleared,
    advance: (ms = 5000) => {
      time += ms;
      tick();
    },
  };
}

test('attention counts foreground seconds, ignores hidden time and caps inactivity', async () => {
  const f = await fixture();
  for (let i = 0; i < 6; i++) f.advance();
  assert.equal(
    f.events.find((e) => e.event === 'page_attention')?.params
      .attention_seconds,
    30,
  );
  assert.equal(
    f.events.filter((e) => e.event === 'product_impression').length,
    1,
  );
  assert.equal(f.events.filter((e) => e.event === 'view_item_list').length, 1);
  f.doc.hidden = true;
  f.doc.dispatchEvent(new Event('visibilitychange'));
  const count = f.events.length;
  f.advance(120000);
  f.advance(120000);
  assert.equal(f.events.length, count);
  f.doc.hidden = false;
  f.doc.dispatchEvent(new Event('visibilitychange'));
  // No interaction for >60s: merely returning visible must not add idle minutes.
  for (let i = 0; i < 6; i++) f.advance();
  assert.equal(f.events.length, count);
  f.win.dispatchEvent(new Event('pointerdown'));
  for (let i = 0; i < 6; i++) f.advance();
  assert.equal(f.events.filter((e) => e.event === 'page_attention').length, 2);
  f.stop();
  assert.equal(f.cleared(), true);
});
test('scroll milestones deduplicate, hidden products are not impressions and throttled clocks are bounded', async () => {
  const f = await fixture();
  f.target.hidden = true;
  f.win.scrollY = 850;
  f.advance(120000);
  assert.equal(
    f.events.filter((e) => e.event === 'product_impression').length,
    0,
  );
  assert.deepEqual(
    f.events
      .filter((e) => e.event === 'scroll_depth')
      .map((e) => e.params.percent_scrolled),
    [25, 50, 75, 90],
  );
  f.advance();
  f.win.dispatchEvent(new Event('pagehide'));
  assert.equal(f.events.filter((e) => e.event === 'scroll_depth').length, 4);
  assert.equal(
    f.events.find((e) => e.event === 'page_attention')?.params
      .attention_seconds,
    5,
  );
});
