/** A native scroll rail enhanced with controls. No cloned profiles or animation dependency. */
export function initSciencePeopleCarousel(root: HTMLElement): () => void {
  const carousel = root.querySelector<HTMLElement>('[data-sp-carousel]');
  const track = carousel?.querySelector<HTMLElement>('[data-sp-track]');
  if (!carousel || !track) return () => {};
  const cards = Array.from(
    track.querySelectorAll<HTMLElement>('.sp-scientist'),
  );
  const dots = Array.from(
    carousel.querySelectorAll<HTMLButtonElement>('[data-sp-dot]'),
  );
  const controls = carousel.querySelectorAll<HTMLElement>('[data-sp-controls]');
  const previous = carousel.querySelector<HTMLButtonElement>('[data-sp-prev]');
  const next = carousel.querySelector<HTMLButtonElement>('[data-sp-next]');
  const status = carousel.querySelector<HTMLElement>('[data-sp-status]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let offsets: number[] = [];
  let paused = false;
  let hovered = false;
  let focused = false;
  let visible = false;
  let scrollTimer: ReturnType<typeof setTimeout> | undefined;
  const update = () => {
    dots.forEach((dot, position) => {
      dot.hidden = position >= offsets.length;
      if (position === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };
  const go = (position: number, manual = false) => {
    if (!offsets.length) return;
    index = (position + offsets.length) % offsets.length;
    track.scrollTo({
      left: offsets[index],
      behavior: reduced.matches ? 'instant' : 'smooth',
    });
    update();
    if (manual) paused = true;
    if (manual && status) {
      const name = cards[index]?.querySelector('h3')?.textContent ?? '';
      status.textContent = `Mostrando ${name}`;
    }
  };
  const measure = () => {
    const max = track.scrollWidth - track.clientWidth;
    const first = cards[0]?.offsetLeft ?? 0;
    offsets = cards
      .map((card) => card.offsetLeft - first)
      .filter((offset) => offset < max - 2);
    offsets.push(Math.max(0, max));
    index = Math.min(index, offsets.length - 1);
    track.scrollTo({ left: offsets[index], behavior: 'instant' });
    controls.forEach((control) => {
      control.hidden = max < 2;
    });
    update();
  };
  const onScroll = () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      index = offsets.reduce(
        (best, offset, position) =>
          Math.abs(offset - track.scrollLeft) <
          Math.abs((offsets[best] ?? 0) - track.scrollLeft)
            ? position
            : best,
        0,
      );
      update();
    }, 140);
  };
  const onPrevious = () => go(index - 1, true);
  const onNext = () => go(index + 1, true);
  const onEnter = () => {
    hovered = true;
  };
  const onLeave = () => {
    hovered = false;
  };
  const onFocus = () => {
    focused = true;
  };
  const onBlur = (event: FocusEvent) => {
    focused =
      event.relatedTarget instanceof Node &&
      carousel.contains(event.relatedTarget);
  };
  const onTouch = () => {
    paused = true;
    update();
  };
  const onKey = (event: KeyboardEvent) => {
    if (
      event.target !== track ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return;
    event.preventDefault();
    go(
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? offsets.length - 1
          : index + (event.key === 'ArrowRight' ? 1 : -1),
      true,
    );
  };
  const dotListeners = dots.map((dot, position) => {
    const listener = () => go(position, true);
    dot.addEventListener('click', listener);
    return () => dot.removeEventListener('click', listener);
  });
  previous?.addEventListener('click', onPrevious);
  next?.addEventListener('click', onNext);
  carousel.addEventListener('pointerenter', onEnter);
  carousel.addEventListener('pointerleave', onLeave);
  carousel.addEventListener('focusin', onFocus);
  carousel.addEventListener('focusout', onBlur);
  track.addEventListener('pointerdown', onTouch);
  track.addEventListener('keydown', onKey);
  track.addEventListener('scroll', onScroll, { passive: true });
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
    },
    { threshold: 0.25 },
  );
  observer.observe(carousel);
  const resize = new ResizeObserver(measure);
  resize.observe(track);
  const timer = setInterval(() => {
    if (
      visible &&
      !document.hidden &&
      !paused &&
      !hovered &&
      !focused &&
      !reduced.matches &&
      offsets.length > 1
    )
      go(index + 1);
  }, 5200);
  measure();
  return () => {
    clearInterval(timer);
    clearTimeout(scrollTimer);
    resize.disconnect();
    observer.disconnect();
    dotListeners.forEach((remove) => remove());
    previous?.removeEventListener('click', onPrevious);
    next?.removeEventListener('click', onNext);
    carousel.removeEventListener('pointerenter', onEnter);
    carousel.removeEventListener('pointerleave', onLeave);
    carousel.removeEventListener('focusin', onFocus);
    carousel.removeEventListener('focusout', onBlur);
    track.removeEventListener('pointerdown', onTouch);
    track.removeEventListener('keydown', onKey);
    track.removeEventListener('scroll', onScroll);
  };
}
