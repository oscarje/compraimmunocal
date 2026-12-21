import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { createContext, SourceTextModule } from 'node:vm';
import { formatScienceCount } from '../src/lib/scienceProof.ts';

class NodeMock {
  dataset: Record<string, string> = {};
  textContent = '';
  children: NodeMock[] = [];
  classes = new Set<string>();
  classList = {
    add: (value: string) => this.classes.add(value),
    remove: (value: string) => this.classes.delete(value),
  };
  contains(node: NodeMock): boolean {
    return node === this || this.children.some((child) => child.contains(node));
  }
}
async function fixture(reduced = false, supportObserver = true) {
  const counters = [
    ['13', '0', '+', '+13%'],
    ['39.9', '1', '', '39,9%'],
    ['35.5', '1', '+', '+35,5%'],
  ].map(([target, decimals, prefix, final]) => {
    const node = new NodeMock();
    node.dataset = {
      scienceCount: target!,
      decimals: decimals!,
      prefix: prefix!,
      countDelay: '0',
    };
    node.textContent = final!;
    return node;
  });
  const articles = counters.map((counter) => {
    const node = new NodeMock();
    node.children = [counter];
    return node;
  });
  const heading = new NodeMock(),
    closing = new NodeMock();
  const targets = [heading, ...articles, closing];
  const root = Object.assign(new NodeMock(), {
    querySelectorAll: (selector: string) =>
      selector === '[data-science-reveal]' ? targets : counters,
  });
  class Media extends EventTarget {
    matches = reduced;
  }
  const media = new Media();
  const frames = new Map<number, (now: number) => void>();
  let id = 0;
  let callback: (
    entries: { target: NodeMock; isIntersecting: boolean }[],
  ) => void = () => {};
  const observed = new Set<NodeMock>();
  class Observer {
    constructor(cb: typeof callback) {
      callback = cb;
    }
    observe(node: NodeMock) {
      observed.add(node);
    }
    unobserve(node: NodeMock) {
      observed.delete(node);
    }
    disconnect() {
      observed.clear();
    }
  }
  const context = createContext({
    IntersectionObserver: supportObserver ? Observer : undefined,
    window: {
      matchMedia: () => media,
      requestAnimationFrame: (cb: (time: number) => void) => {
        frames.set(++id, cb);
        return id;
      },
      cancelAnimationFrame: (frame: number) => frames.delete(frame),
    },
  });
  const source = await readFile(
    new URL('../src/lib/scienceProof.ts', import.meta.url),
    'utf8',
  );
  const module = new SourceTextModule(stripTypeScriptTypes(source), {
    context,
  });
  await module.link(() => {
    throw new Error('No animation dependencies expected');
  });
  await module.evaluate();
  const cleanup = (
    module.namespace as { initScienceProof: (root: NodeMock) => () => void }
  ).initScienceProof(root);
  return {
    root,
    counters,
    articles,
    targets,
    frames,
    observed,
    media,
    cleanup,
    show(nodes = targets) {
      callback(nodes.map((target) => ({ target, isIntersecting: true })));
    },
    tick(time: number) {
      const callbacks = [...frames.values()];
      frames.clear();
      callbacks.forEach((cb) => cb(time));
    },
  };
}

test('scientific counters preserve explicit decimal commas and signs', () => {
  assert.equal(formatScienceCount(13, 0, '+'), '+13%');
  assert.equal(formatScienceCount(39.9, 1, ''), '39,9%');
  assert.equal(formatScienceCount(35.5, 1, '+'), '+35,5%');
});
test('SSR values remain intact before observation and animate once to exact final figures', async () => {
  const f = await fixture();
  assert.deepEqual(
    f.counters.map((c) => c.textContent),
    ['+13%', '39,9%', '+35,5%'],
  );
  assert.equal(f.frames.size, 0);
  f.show();
  f.tick(0);
  assert.deepEqual(
    f.counters.map((c) => c.textContent),
    ['+0%', '0,0%', '+0,0%'],
  );
  f.tick(850);
  assert.notEqual(f.counters[1]?.textContent, '39,9%');
  f.tick(2000);
  assert.deepEqual(
    f.counters.map((c) => c.textContent),
    ['+13%', '39,9%', '+35,5%'],
  );
  assert.equal(f.frames.size, 0);
  assert.equal(f.observed.size, 0);
  f.show();
  assert.equal(f.frames.size, 0);
  f.cleanup();
});
test('mobile statistics animate only when each result becomes visible', async () => {
  const f = await fixture();
  f.show([f.articles[0]!]);
  f.tick(0);
  f.tick(2000);
  assert.equal(f.counters[0]?.textContent, '+13%');
  assert.equal(f.counters[2]?.textContent, '+35,5%');
  f.show([f.articles[2]!]);
  f.tick(10000);
  assert.equal(f.counters[2]?.textContent, '+0,0%');
  f.tick(12000);
  assert.equal(f.counters[2]?.textContent, '+35,5%');
  f.cleanup();
});
test('reduced motion, unsupported observers and preference changes retain accessible final values', async () => {
  for (const [reduced, supported] of [
    [true, true],
    [false, false],
  ]) {
    const f = await fixture(reduced, supported);
    assert.equal(f.root.classes.has('science-enhanced'), false);
    assert.equal(f.frames.size, 0);
    assert.equal(f.counters[1]?.textContent, '39,9%');
  }
  const f = await fixture();
  f.show();
  f.tick(0);
  f.media.matches = true;
  f.media.dispatchEvent(new Event('change'));
  assert.equal(f.frames.size, 0);
  assert.deepEqual(
    f.counters.map((c) => c.textContent),
    ['+13%', '39,9%', '+35,5%'],
  );
  assert.ok(f.targets.every((target) => target.classes.has('is-revealed')));
  f.cleanup();
});
