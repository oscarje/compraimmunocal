export type HeroNavigation =
  'previous' | 'next' | 'indicator' | 'keyboard' | 'swipe';

/** Native progressive enhancement: SSR leaves the first slide and its links usable. */
export function initHeroSlider(root: HTMLElement): () => void {
  const slides = Array.from(
    root.querySelectorAll<HTMLElement>('[data-hero-slide]'),
  );
  const controls = root.querySelector<HTMLElement>('[data-hero-controls]');
  if (slides.length < 2 || !controls || root.dataset.heroInitialized === 'true')
    return () => {};
  root.dataset.heroInitialized = 'true';
  const indicators = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-hero-go]'),
  );
  const playback = root.querySelector<HTMLButtonElement>(
    '[data-hero-playback]',
  );
  const status = root.querySelector<HTMLElement>('[data-hero-status]');
  const counter = root.querySelector<HTMLElement>('[data-hero-counter]');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  const listenerOptions = { signal: abort.signal };
  const interval = Math.max(5000, Number(root.dataset.interval) || 5000);
  let active = 0;
  let loading = false;
  let request = 0;
  let destroyed = false;
  let userPaused = false;
  let hovering = root.matches(':hover');
  let focused = root.contains(document.activeElement);
  let inViewport = true;
  let timer: number | undefined;
  let pointer: { id: number; x: number; y: number } | undefined;

  function stopTimer() {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = undefined;
  }
  function schedule() {
    stopTimer();
    const paused = userPaused || media.matches;
    if (playback) {
      playback.disabled = media.matches;
      playback.setAttribute(
        'aria-label',
        media.matches
          ? 'Reproducción automática desactivada por preferencia de movimiento reducido'
          : paused
            ? 'Reanudar reproducción automática'
            : 'Pausar reproducción automática',
      );
      playback
        .querySelector<HTMLElement>('[data-pause-icon]')
        ?.toggleAttribute('hidden', paused);
      playback
        .querySelector<HTMLElement>('[data-play-icon]')
        ?.toggleAttribute('hidden', !paused);
    }
    root.dataset.autoplay = paused ? 'paused' : 'enabled';
    if (
      !loading &&
      !paused &&
      !hovering &&
      !focused &&
      inViewport &&
      !document.hidden
    ) {
      timer = window.setTimeout(() => show(active + 1), interval);
    }
  }
  function show(index: number, manual?: HeroNavigation) {
    const next = ((index % slides.length) + slides.length) % slides.length;
    // With indicators only, reset the delay; hover/focus still pause rotation.
    if (manual && playback) userPaused = true;
    const selectedSlide = slides[next];
    const currentRequest = ++request;
    loading = true;
    stopTimer();
    root.setAttribute('aria-busy', 'true');
    selectedSlide
      ?.querySelectorAll<HTMLElement>('[data-hero-deferred]')
      .forEach((node) => {
        if (node.dataset.heroSrcset)
          node.setAttribute('srcset', node.dataset.heroSrcset);
        if (node.dataset.heroSrc)
          node.setAttribute('src', node.dataset.heroSrc);
        node.setAttribute('loading', 'eager');
        node.removeAttribute('data-hero-deferred');
      });
    const commit = () => {
      if (destroyed || currentRequest !== request) return;
      root.style.setProperty(
        '--hero-controls-color',
        selectedSlide?.dataset.controlsColor || '#173a52',
      );
      // All content, theme, image and CTAs live in the same panel. Never update them separately.
      slides.forEach((slide, i) => {
        const selected = i === next;
        slide.classList.toggle('is-active', selected);
        slide.inert = !selected;
        slide.setAttribute('aria-hidden', String(!selected));
      });
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle('is-current', i === next);
        indicator.setAttribute('aria-current', String(i === next));
      });
      active = next;
      if (counter)
        counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (manual) {
        if (status)
          status.textContent = slides[active]?.getAttribute('aria-label') || '';
        root.dispatchEvent(
          new CustomEvent('immunocal:hero-change', {
            bubbles: true,
            detail: {
              slideId: slides[active]?.dataset.slideId,
              productId: slides[active]?.dataset.productId,
              method: manual,
            },
          }),
        );
      }
      loading = false;
      root.dataset.heroReady = 'true';
      root.setAttribute('aria-busy', 'false');
      schedule();
    };
    // Decode the selected responsive image and backdrop before exposing any of its copy.
    // Keep the previous complete slide visible while a new one is loading.
    const images = Array.from(
      selectedSlide?.querySelectorAll<HTMLImageElement>('img') || [],
    );
    images.forEach((image) => image.setAttribute('loading', 'eager'));
    const waitForImage = async (image: HTMLImageElement): Promise<void> => {
      if (!image.complete)
        await new Promise<void>((resolve) => {
          const settled = () => {
            image.removeEventListener('load', settled);
            image.removeEventListener('error', settled);
            resolve();
          };
          image.addEventListener('load', settled, { once: true });
          image.addEventListener('error', settled, { once: true });
        });
      try {
        await image.decode();
      } catch {
        // A responsive source change can cancel decode while its new request is still loading.
        if (!image.complete) await waitForImage(image);
      }
    };
    if (!images.length) commit();
    else void Promise.all(images.map(waitForImage)).then(commit);
  }

  root
    .querySelector('[data-hero-previous]')
    ?.addEventListener(
      'click',
      () => show(active - 1, 'previous'),
      listenerOptions,
    );
  root
    .querySelector('[data-hero-next]')
    ?.addEventListener(
      'click',
      () => show(active + 1, 'next'),
      listenerOptions,
    );
  indicators.forEach((button, index) =>
    button.addEventListener(
      'click',
      () => show(index, 'indicator'),
      listenerOptions,
    ),
  );
  playback?.addEventListener(
    'click',
    () => {
      userPaused = !userPaused;
      schedule();
    },
    listenerOptions,
  );
  controls.addEventListener(
    'keydown',
    (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key))
        return;
      event.preventDefault();
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? slides.length - 1
            : active + (event.key === 'ArrowRight' ? 1 : -1);
      show(next, 'keyboard');
    },
    listenerOptions,
  );
  root.addEventListener(
    'mouseenter',
    () => {
      hovering = true;
      schedule();
    },
    listenerOptions,
  );
  root.addEventListener(
    'mouseleave',
    () => {
      hovering = false;
      schedule();
    },
    listenerOptions,
  );
  root.addEventListener(
    'focusin',
    () => {
      focused = true;
      schedule();
    },
    listenerOptions,
  );
  root.addEventListener(
    'focusout',
    (event) => {
      focused = root.contains(event.relatedTarget as Node | null);
      schedule();
    },
    listenerOptions,
  );
  root.addEventListener(
    'pointerdown',
    (event) => {
      if (
        event.pointerType !== 'touch' ||
        !event.isPrimary ||
        (event.target as Element).closest('a, button')
      )
        return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      stopTimer();
    },
    listenerOptions,
  );
  root.addEventListener(
    'pointerup',
    (event) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      pointer = undefined;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.4)
        show(active + (dx < 0 ? 1 : -1), 'swipe');
      else schedule();
    },
    listenerOptions,
  );
  root.addEventListener(
    'pointercancel',
    () => {
      pointer = undefined;
      schedule();
    },
    listenerOptions,
  );
  document.addEventListener('visibilitychange', schedule, listenerOptions);
  media.addEventListener('change', schedule);
  const observer =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(
          (entries) => {
            inViewport = entries[0]?.isIntersecting ?? false;
            schedule();
          },
          { threshold: 0.1 },
        );
  observer?.observe(root);
  controls.hidden = false;
  show(0);

  return () => {
    destroyed = true;
    request++;
    stopTimer();
    abort.abort();
    observer?.disconnect();
    media.removeEventListener('change', schedule);
    controls.hidden = true;
    delete root.dataset.heroInitialized;
  };
}
