import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { createContext, SourceTextModule } from 'node:vm';
import { heroSlides } from '../src/data/heroSlides.ts';

class ElementMock extends EventTarget {
  dataset: Record<string, string> = {};
  attributes = new Map<string, string>();
  children: ElementMock[] = [];
  classes = new Set<string>();
  hidden = false;
  inert = false;
  disabled = false;
  textContent = '';
  selectors = new Map<string, ElementMock[]>();
  style = {
    values: new Map<string, string>(),
    setProperty: (key: string, value: string) => {
      this.style.values.set(key, value);
    },
  };
  classList = {
    toggle: (name: string, active: boolean) => {
      if (active) this.classes.add(name);
      else this.classes.delete(name);
    },
  };
  querySelector(selector: string) {
    return this.selectors.get(selector)?.[0] || null;
  }
  querySelectorAll(selector: string) {
    return this.selectors.get(selector) || [];
  }
  setAttribute(key: string, value: string) {
    this.attributes.set(key, value);
  }
  getAttribute(key: string) {
    return this.attributes.get(key) || null;
  }
  removeAttribute(key: string) {
    this.attributes.delete(key);
  }
  toggleAttribute(key: string, active: boolean) {
    if (active) this.attributes.set(key, '');
    else this.attributes.delete(key);
  }
  contains(target: unknown): boolean {
    return (
      target === this || this.children.some((child) => child.contains(target))
    );
  }
  matches() {
    return false;
  }
  closest() {
    return null;
  }
}
function emit(
  target: EventTarget,
  type: string,
  extra: Record<string, unknown> = {},
) {
  target.dispatchEvent(
    Object.assign(new Event(type, { cancelable: true }), extra),
  );
}
async function fixture(reduced = false, indicatorsOnly = false) {
  const root = new ElementMock();
  root.dataset.interval = '5000';
  const controls = new ElementMock();
  controls.hidden = true;
  const indicators = heroSlides.map(() => new ElementMock());
  const images = heroSlides.map((_, i) =>
    [0, 1].map((j) => {
      const image = new ElementMock();
      image.dataset.heroSrc = `/${j === 0 ? 'product' : 'background'}-${i}.webp`;
      image.dataset.heroSrcset = `/${j === 0 ? 'product' : 'background'}-${i}.webp 1200w`;
      if (i === 0) image.setAttribute('src', image.dataset.heroSrc);
      return image;
    }),
  );
  const panels = heroSlides.map((slide, i) => {
    const panel = new ElementMock();
    panel.dataset = {
      slideId: slide.id,
      productId: slide.productId,
      controlsColor: slide.theme.text,
    };
    panel.setAttribute(
      'aria-label',
      `${i + 1} de ${heroSlides.length}: ${slide.title}`,
    );
    panel.selectors.set('[data-hero-deferred]', i === 0 ? [] : images[i]!);
    return panel;
  });
  const previous = new ElementMock(),
    next = new ElementMock(),
    playback = new ElementMock(),
    status = new ElementMock(),
    counter = new ElementMock();
  playback.selectors.set('[data-pause-icon]', [new ElementMock()]);
  playback.selectors.set('[data-play-icon]', [new ElementMock()]);
  for (const [key, value] of Object.entries({
    '[data-hero-slide]': panels,
    '[data-hero-controls]': [controls],
    '[data-hero-go]': indicators,
    '[data-hero-previous]': [previous],
    '[data-hero-next]': [next],
    '[data-hero-playback]': [playback],
    '[data-hero-status]': [status],
    '[data-hero-counter]': [counter],
  }))
    root.selectors.set(key, value);
  root.children = [...panels, controls];
  controls.children = [previous, next, playback, ...indicators];
  class MediaMock extends EventTarget {
    matches = reduced;
  }
  class DocumentMock extends EventTarget {
    activeElement: unknown = null;
    hidden = false;
  }
  const media = new MediaMock(),
    document = new DocumentMock();
  const timers = new Map<number, { callback: () => void; duration: number }>();
  let timerId = 0;
  const context = createContext({
    AbortController,
    CustomEvent,
    document,
    window: {
      matchMedia: () => media,
      setTimeout: (callback: () => void, duration: number) => {
        timers.set(++timerId, { callback, duration });
        return timerId;
      },
      clearTimeout: (id: number) => timers.delete(id),
    },
  });
  const source = await readFile(
    new URL('../src/lib/heroSlider.ts', import.meta.url),
    'utf8',
  );
  const module = new SourceTextModule(stripTypeScriptTypes(source), {
    context,
  });
  await module.link(() => {
    throw new Error('Slider must have no runtime dependencies');
  });
  await module.evaluate();
  const init = (
    module.namespace as { initHeroSlider: (root: ElementMock) => () => void }
  ).initHeroSlider;
  const events: Record<string, string>[] = [];
  root.addEventListener('immunocal:hero-change', (event) =>
    events.push((event as CustomEvent<Record<string, string>>).detail),
  );
  if (indicatorsOnly)
    for (const selector of [
      '[data-hero-previous]',
      '[data-hero-next]',
      '[data-hero-playback]',
      '[data-hero-counter]',
    ])
      root.selectors.delete(selector);
  const cleanup = init(root);
  return {
    root,
    controls,
    indicators,
    panels,
    images,
    previous,
    next,
    playback,
    status,
    counter,
    timers,
    document,
    media,
    events,
    cleanup,
    tick() {
      const entry = timers.entries().next().value as
        [number, { callback: () => void; duration: number }] | undefined;
      assert.ok(entry);
      timers.delete(entry[0]);
      entry[1].callback();
    },
    active() {
      return panels.findIndex((panel) => panel.classes.has('is-active'));
    },
  };
}

test('eight campaigns have distinct working product destinations and supplied backgrounds', async () => {
  assert.equal(heroSlides.length, 8);
  assert.equal(new Set(heroSlides.map((s) => s.id)).size, 8);
  const backgrounds = await readdir(
    new URL('../src/assets/backgrounds/', import.meta.url),
  );
  for (const slide of heroSlides) {
    assert.equal(slide.primary.href, `/productos/${slide.productId}/`);
    assert.ok(slide.description.length > 40);
    assert.ok(
      backgrounds.some(
        (name) => name.replace(/\.[^.]+$/, '') === slide.backgroundImage,
      ),
    );
    await readFile(
      new URL(
        `../src/content/products/${slide.productId}.json`,
        import.meta.url,
      ),
    );
  }
});
test('autoplay waits five seconds and activates matching text, images and color without loading all slides', async () => {
  const f = await fixture();
  assert.equal(f.controls.hidden, false);
  assert.equal([...f.timers.values()][0]?.duration, 5000);
  assert.equal(f.images[1]?.[0]?.getAttribute('src'), null);
  f.tick();
  assert.equal(f.active(), 1);
  assert.equal(f.panels[0]?.inert, true);
  assert.equal(f.panels[1]?.getAttribute('aria-hidden'), 'false');
  assert.equal(f.images[1]?.[0]?.getAttribute('src'), '/product-1.webp');
  assert.equal(f.images[1]?.[1]?.getAttribute('src'), '/background-1.webp');
  assert.equal(f.images[2]?.[0]?.getAttribute('src'), null);
  assert.equal(
    f.root.style.values.get('--hero-controls-color'),
    heroSlides[1]?.theme.text,
  );
  assert.equal(f.events.length, 0);
  f.cleanup();
});
test('manual arrows, indicators and keyboard wrap correctly, announce changes and pause autoplay', async () => {
  const f = await fixture();
  emit(f.previous, 'click');
  assert.equal(f.active(), heroSlides.length - 1);
  assert.equal(f.counter.textContent, '08 / 08');
  assert.equal(f.timers.size, 0);
  emit(f.indicators[4]!, 'click');
  assert.equal(f.active(), 4);
  assert.equal(f.indicators[4]?.getAttribute('aria-current'), 'true');
  assert.equal(f.events.at(-1)?.productId, heroSlides[4]?.productId);
  assert.match(f.status.textContent, /5 de 8/);
  emit(f.controls, 'keydown', { key: 'Home' });
  assert.equal(f.active(), 0);
  emit(f.controls, 'keydown', { key: 'End' });
  assert.equal(f.active(), heroSlides.length - 1);
  emit(f.controls, 'keydown', { key: 'ArrowRight' });
  assert.equal(f.active(), 0);
  assert.equal(f.events.at(-1)?.method, 'keyboard');
  f.cleanup();
});
test('hover, focus and hidden pages temporarily pause; manual navigation requires explicit resume', async () => {
  const f = await fixture();
  emit(f.root, 'mouseenter');
  assert.equal(f.timers.size, 0);
  emit(f.root, 'mouseleave');
  assert.equal(f.timers.size, 1);
  emit(f.root, 'focusin');
  assert.equal(f.timers.size, 0);
  emit(f.root, 'focusout', { relatedTarget: null });
  assert.equal(f.timers.size, 1);
  f.document.hidden = true;
  emit(f.document, 'visibilitychange');
  assert.equal(f.timers.size, 0);
  f.document.hidden = false;
  emit(f.document, 'visibilitychange');
  assert.equal(f.timers.size, 1);
  emit(f.next, 'click');
  assert.equal(f.timers.size, 0);
  emit(f.root, 'mouseleave');
  assert.equal(f.timers.size, 0);
  emit(f.playback, 'click');
  assert.equal(f.timers.size, 1);
  f.cleanup();
  assert.equal(f.timers.size, 0);
  assert.equal(f.controls.hidden, true);
});
test('reduced motion disables autoplay while touch and controls remain usable; vertical scroll is ignored', async () => {
  const f = await fixture(true);
  assert.equal(f.timers.size, 0);
  assert.equal(f.playback.disabled, true);
  emit(f.next, 'click');
  assert.equal(f.active(), 1);
  emit(f.root, 'pointerdown', {
    pointerType: 'touch',
    isPrimary: true,
    pointerId: 1,
    clientX: 250,
    clientY: 20,
  });
  emit(f.root, 'pointerup', { pointerId: 1, clientX: 80, clientY: 30 });
  assert.equal(f.active(), 2);
  assert.equal(f.events.at(-1)?.method, 'swipe');
  emit(f.root, 'pointerdown', {
    pointerType: 'touch',
    isPrimary: true,
    pointerId: 2,
    clientX: 250,
    clientY: 20,
  });
  emit(f.root, 'pointerup', { pointerId: 2, clientX: 200, clientY: 220 });
  assert.equal(f.active(), 2);
  f.media.matches = false;
  emit(f.media, 'change');
  assert.equal(f.timers.size, 0);
  emit(f.playback, 'click');
  assert.equal(f.timers.size, 1);
  f.cleanup();
});

test('indicators-only controls reset the five-second delay and resume after focus leaves', async () => {
  const f = await fixture(false, true);
  emit(f.indicators[3]!, 'click');
  assert.equal(f.active(), 3);
  assert.equal([...f.timers.values()][0]?.duration, 5000);
  emit(f.root, 'focusin');
  assert.equal(f.timers.size, 0);
  emit(f.root, 'focusout', { relatedTarget: null });
  assert.equal(f.timers.size, 1);
  f.tick();
  assert.equal(f.active(), 4);
  f.cleanup();
});
