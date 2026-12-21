import { safeIdentifier, type EventName } from './core';

type Track = (event: EventName, params?: Record<string, unknown>) => void;

/** Visibility and recent interaction are attention proxies, never eye tracking. */
export function startEngagementTracking(track: Track): () => void {
  const abort = new AbortController();
  const options = { signal: abort.signal, passive: true };
  const now = () => performance.now();
  let lastSample = now();
  let lastInteraction = lastSample;
  let pageSeconds = 0;
  let measurable = !document.hidden && document.hasFocus();
  const depths = new Set<number>();
  const seenProducts = new Set<string>();
  const seenSections = new Set<string>();
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>(
      '[data-analytics-section], [data-analytics-product]',
    ),
  );
  const attention = new Map<HTMLElement, number>();
  const visits = new Map<HTMLElement, number>();
  const visible = (node: HTMLElement) => {
    if (node.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const height = Math.max(
      0,
      Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0),
    );
    const width = Math.max(
      0,
      Math.min(rect.right, innerWidth) - Math.max(rect.left, 0),
    );
    return (
      height / Math.min(rect.height, innerHeight) >= 0.5 &&
      width / Math.min(rect.width, innerWidth) >= 0.5
    );
  };
  const sectionParams = (node: HTMLElement) => {
    const product = safeIdentifier(node.dataset.analyticsProduct);
    return {
      section_id:
        safeIdentifier(
          node.dataset.analyticsSection ||
            node.closest<HTMLElement>('[data-analytics-section]')?.dataset
              .analyticsSection,
        ) || 'product_card',
      ...(product ? { product_id: product } : {}),
    };
  };
  let previousVisible = new Set(targets.filter(visible));
  function flush() {
    if (pageSeconds >= 1) {
      track('page_attention', {
        attention_seconds: Math.round(pageSeconds * 10) / 10,
      });
      pageSeconds = 0;
    }
    for (const [node, seconds] of attention) {
      if (seconds < 1) continue;
      track('section_attention', {
        ...sectionParams(node),
        attention_seconds: Math.round(seconds * 10) / 10,
      });
      attention.set(node, 0);
    }
  }
  function sample() {
    const current = now();
    // Never turn a throttled/background interval into minutes of attention.
    const seconds =
      Math.max(
        0,
        Math.min(
          current - lastSample,
          5000,
          lastInteraction + 60000 - lastSample,
        ),
      ) / 1000;
    lastSample = current;
    const visibleNow = document.hidden
      ? new Set<HTMLElement>()
      : new Set(targets.filter(visible));
    if (measurable && seconds > 0) {
      pageSeconds += seconds;
      for (const node of targets) {
        if (!visibleNow.has(node) || !previousVisible.has(node)) continue;
        const visit = (visits.get(node) || 0) + seconds;
        visits.set(node, visit);
        attention.set(node, (attention.get(node) || 0) + seconds);
        if (visit < 1) continue;
        const params = sectionParams(node);
        if (
          node.dataset.analyticsSection &&
          !seenSections.has(params.section_id)
        ) {
          seenSections.add(params.section_id);
          track('section_view', params);
        }
        const product = safeIdentifier(node.dataset.analyticsProduct);
        const impressionKey = product + ':' + params.section_id;
        if (product && !seenProducts.has(impressionKey)) {
          seenProducts.add(impressionKey);
          track('product_impression', {
            product_id: product,
            placement: params.section_id,
          });
          if (!node.closest('[data-hero-slide]'))
            track('view_item_list', {
              item_list_id: 'products',
              product_id: product,
              items: [
                {
                  item_id: product,
                  item_name: node.dataset.analyticsName || product,
                },
              ],
            });
        }
      }
    }
    previousVisible = visibleNow;
    measurable = !document.hidden && document.hasFocus();
    if (pageSeconds >= 30) flush();
  }
  function scrollDepth() {
    if (document.hidden || !document.hasFocus()) return;
    const root = document.documentElement;
    const height = root.scrollHeight - innerHeight;
    if (height <= 0) return;
    const percent = Math.min(100, Math.round((window.scrollY / height) * 100));
    for (const depth of [25, 50, 75, 90]) {
      if (percent < depth || depths.has(depth)) continue;
      depths.add(depth);
      track('scroll_depth', { percent_scrolled: depth });
    }
  }
  const interact = () => {
    const current = now();
    if (current - lastSample >= 1000) {
      sample();
      scrollDepth();
    }
    lastInteraction = current;
  };
  for (const event of ['pointerdown', 'keydown', 'scroll', 'touchstart'])
    window.addEventListener(event, interact, options);
  document.addEventListener(
    'visibilitychange',
    () => {
      sample();
      if (document.hidden) flush();
    },
    options,
  );
  window.addEventListener(
    'blur',
    () => {
      sample();
      flush();
    },
    options,
  );
  window.addEventListener(
    'focus',
    () => {
      lastSample = now();
      lastInteraction = lastSample;
      measurable = true;
    },
    options,
  );
  window.addEventListener(
    'pagehide',
    () => {
      sample();
      flush();
    },
    options,
  );
  window.addEventListener(
    'pageshow',
    () => {
      lastSample = now();
      lastInteraction = lastSample;
      measurable = !document.hidden && document.hasFocus();
    },
    options,
  );
  const timer = window.setInterval(() => {
    sample();
    scrollDepth();
  }, 1000);
  scrollDepth();
  return () => {
    abort.abort();
    window.clearInterval(timer);
    attention.clear();
  };
}
