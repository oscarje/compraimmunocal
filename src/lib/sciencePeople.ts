import { initSciencePeopleCarousel } from './sciencePeopleCarousel';

/** Reveal is progressive enhancement: every portrait and text remains visible without JS. */
export function initSciencePeople(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  const cleanupCarousel = initSciencePeopleCarousel(root);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set<Animation>();
  const settle = () => {
    if (!reduced.matches) return;
    active.forEach((animation) => animation.finish());
    active.clear();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (reduced.matches || !(entry.target instanceof HTMLElement)) return;
        const element = entry.target;
        const parts = [element];
        Array.from(parts).forEach((part, index) => {
          const animation = part.animate(
            [
              { opacity: 0.25, transform: 'translateY(12px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 620,
              delay: Math.min(index * 65, 260),
              easing: 'cubic-bezier(.2,.7,.3,1)',
            },
          );
          active.add(animation);
          animation.onfinish = () => active.delete(animation);
        });
      });
    },
    { threshold: 0.13 },
  );
  root
    .querySelectorAll<HTMLElement>('[data-sp-reveal]')
    .forEach((element) => observer.observe(element));
  reduced.addEventListener('change', settle);
  const cleanup = () => {
    cleanupCarousel();
    observer.disconnect();
    active.forEach((animation) => animation.cancel());
    active.clear();
    reduced.removeEventListener('change', settle);
  };
  window.addEventListener('pagehide', cleanup, { once: true });
  return cleanup;
}
