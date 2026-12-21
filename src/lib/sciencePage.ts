/** Motion enhances an already readable page. Percentages always keep their published values. */
export function initSciencePage(root: HTMLElement): () => void {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = root.querySelector<HTMLElement>('.sc-hero');
  const molecule = root.querySelector<HTMLElement>('[data-sc-molecule-motion]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let visible = false;
  let entered = false;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let currentX = 0;
  let currentY = 0;
  const animations = new Set<Animation>();
  const canMove = () => visible && !media.matches && !document.hidden;
  const draw = () => {
    frame = 0;
    if (!hero || !molecule || !canMove()) return;
    currentX += (pointerX - currentX) * 0.1;
    currentY += (pointerY - currentY) * 0.1;
    const bounds = hero.getBoundingClientRect();
    const progress = Math.max(
      -1,
      Math.min(
        1,
        (innerHeight / 2 - bounds.top - bounds.height / 2) /
          ((innerHeight + bounds.height) / 2),
      ),
    );
    const mobile = innerWidth < 761;
    molecule.style.transform = `translate3d(${currentX * 8}px,${progress * (mobile ? -8 : -20) + currentY * 5}px,0) rotateX(${-currentY * 2.5}deg) rotateY(${currentX * 3.5}deg) rotate(${progress * (mobile ? 2 : 4)}deg)`;
    if (Math.abs(pointerX - currentX) + Math.abs(pointerY - currentY) > 0.002)
      schedule();
  };
  const schedule = () => {
    if (!frame && canMove()) frame = requestAnimationFrame(draw);
  };
  const finishMotion = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pointerX = pointerY = currentX = currentY = 0;
    molecule?.style.removeProperty('transform');
    animations.forEach((animation) => animation.finish());
    animations.clear();
  };
  const syncScene = () => {
    hero?.classList.toggle('sc-scene-out', !visible || document.hidden);
    if (!canMove()) finishMotion();
    else schedule();
  };
  const pointerMove = (event: PointerEvent) => {
    if (!hero || !canMove() || !finePointer.matches || innerWidth < 761) return;
    const bounds = hero.getBoundingClientRect();
    pointerX = Math.max(
      -1,
      Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
    );
    pointerY = Math.max(
      -1,
      Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
    );
    schedule();
  };
  const pointerLeave = () => {
    pointerX = pointerY = 0;
    schedule();
  };
  if (typeof IntersectionObserver === 'undefined') return () => {};
  const heroObserver = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    syncScene();
    if (visible && !entered) {
      entered = true;
      if (!media.matches && typeof hero?.animate === 'function') {
        hero
          .querySelectorAll<HTMLElement>('.sc-hero-heading > *, .sc-benefit')
          .forEach((element, i) => {
            const animation = element.animate(
              [
                { opacity: 0.2, transform: 'translateY(12px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 750,
                delay: i * 90,
                easing: 'cubic-bezier(.2,.7,.3,1)',
              },
            );
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          });
      }
    }
  });
  if (hero) heroObserver.observe(hero);
  syncScene();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add('is-visible');
        observer.unobserve(element);
        if (!media.matches && typeof element.animate === 'function') {
          const animation = element.animate(
            [
              { opacity: 0.35, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)' },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      });
    },
    { threshold: 0.18 },
  );
  root
    .querySelectorAll('[data-sc-reveal], [data-sc-step]')
    .forEach((el) => observer.observe(el));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  media.addEventListener('change', syncScene);
  document.addEventListener('visibilitychange', syncScene);
  hero?.addEventListener('pointermove', pointerMove, { passive: true });
  hero?.addEventListener('pointerleave', pointerLeave);
  const cleanup = () => {
    heroObserver.disconnect();
    observer.disconnect();
    visible = false;
    finishMotion();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    media.removeEventListener('change', syncScene);
    document.removeEventListener('visibilitychange', syncScene);
    hero?.removeEventListener('pointermove', pointerMove);
    hero?.removeEventListener('pointerleave', pointerLeave);
  };
  window.addEventListener('pagehide', cleanup, { once: true });
  return cleanup;
}
