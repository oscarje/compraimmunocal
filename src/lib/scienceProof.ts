/** Progressive enhancement scoped to the scientific results section. */
export function formatScienceCount(
  value: number,
  decimals: number,
  prefix: string,
): string {
  return `${prefix}${value.toFixed(decimals).replace('.', ',')}%`;
}
export function initScienceProof(root: HTMLElement): () => void {
  if (root.dataset.scienceInitialized === 'true') return () => {};
  root.dataset.scienceInitialized = 'true';
  const targets = Array.from(
    root.querySelectorAll<HTMLElement>('[data-science-reveal]'),
  );
  const counters = Array.from(
    root.querySelectorAll<HTMLElement>('[data-science-count]'),
  ).map((node) => ({
    node,
    final: node.textContent || '',
    target: Number(node.dataset.scienceCount),
    start: undefined as number | undefined,
  }));
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (
    media.matches ||
    typeof IntersectionObserver === 'undefined' ||
    typeof window.requestAnimationFrame !== 'function'
  )
    return () => {};
  const pending = new Set(targets);
  const active = new Set<(typeof counters)[number]>();
  let frame: number | undefined;
  let stopped = false;
  const finish = () => {
    stopped = true;
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    frame = undefined;
    counters.forEach((counter) => (counter.node.textContent = counter.final));
    targets.forEach((target) => target.classList.add('is-revealed'));
    pending.clear();
    active.clear();
    observer.disconnect();
    root.dataset.scienceAnimated = 'true';
    media.removeEventListener('change', motionChange);
  };
  const motionChange = () => {
    if (media.matches) finish();
  };
  const checkComplete = () => {
    if (!pending.size && !active.size) finish();
  };
  const animate = (now: number) => {
    frame = undefined;
    if (stopped) return;
    active.forEach((counter) => {
      counter.start ??= now;
      const progress = Math.max(
        0,
        Math.min(
          1,
          (now -
            counter.start -
            (Number(counter.node.dataset.countDelay) || 0)) /
            1750,
        ),
      );
      if (progress === 1) {
        counter.node.textContent = counter.final;
        active.delete(counter);
      } else
        counter.node.textContent = formatScienceCount(
          counter.target * (1 - Math.pow(1 - progress, 3)),
          Number(counter.node.dataset.decimals) || 0,
          counter.node.dataset.prefix || '',
        );
    });
    if (active.size) frame = window.requestAnimationFrame(animate);
    checkComplete();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      if (stopped) return;
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement;
        if (!entry.isIntersecting || !pending.has(target)) return;
        pending.delete(target);
        observer.unobserve(target);
        target.classList.add('is-revealed');
        counters.forEach((counter) => {
          if (target.contains(counter.node) && Number.isFinite(counter.target))
            active.add(counter);
        });
      });
      if (active.size && frame === undefined)
        frame = window.requestAnimationFrame(animate);
      checkComplete();
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
  );
  root.classList.add('science-enhanced');
  media.addEventListener('change', motionChange);
  targets.forEach((target) => observer.observe(target));
  return () => {
    finish();
    root.classList.remove('science-enhanced');
  };
}
