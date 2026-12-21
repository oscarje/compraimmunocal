/** Product interactions enhance native buttons/details; the first image and composition work without JS. */
export function initProductDetail(root: HTMLElement): void {
  const mobileBuy = root.querySelector<HTMLElement>('[data-mobile-buy]');
  const primaryBuy = root.querySelector<HTMLElement>('.pd-purchase .pd-buy');
  if (mobileBuy && primaryBuy instanceof HTMLAnchorElement) {
    new IntersectionObserver(([entry]) => {
      mobileBuy.hidden = !!entry?.isIntersecting;
    }).observe(primaryBuy);
  }
  const gallery = root.querySelector<HTMLElement>('[data-pd-gallery]');
  const thumbs = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-gallery-go]'),
  );
  const frames = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-gallery-frame]'),
  );
  const dialog = root.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  const large = root.querySelector<HTMLElement>('[data-gallery-large]');
  const status = root.querySelector<HTMLElement>('[data-gallery-status]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selected = 0;
  let opener: HTMLElement | null = null;
  const syncLarge = () => {
    const image = frames[selected]?.querySelector('img');
    if (!image || !large) return;
    const copy = image.cloneNode(true) as HTMLImageElement;
    copy.loading = 'eager';
    large.replaceChildren(copy);
  };
  const select = (index: number, focus = false) => {
    if (!frames.length) return;
    const next = (index + frames.length) % frames.length;
    if (next === selected) {
      if (focus) thumbs[selected]?.focus();
      return;
    }
    selected = next;
    frames.forEach((frame, i) => (frame.hidden = i !== selected));
    thumbs.forEach((thumb, i) =>
      thumb.setAttribute('aria-pressed', String(i === selected)),
    );
    const image = frames[selected]?.querySelector('img');
    if (image) {
      if (image.dataset.gallerySrcset)
        image.srcset = image.dataset.gallerySrcset;
      if (image.dataset.gallerySrc) image.src = image.dataset.gallerySrc;
      delete image.dataset.gallerySrc;
      delete image.dataset.gallerySrcset;
      image.loading = 'eager';
    }
    if (status)
      status.textContent = `Imagen ${selected + 1} de ${frames.length}: ${image?.alt || ''}`;
    if (!reduced.matches)
      frames[selected]?.animate([{ opacity: 0.25 }, { opacity: 1 }], {
        duration: 180,
        easing: 'ease-out',
      });
    if (focus) thumbs[selected]?.focus();
    if (dialog?.open) syncLarge();
    root.dispatchEvent(
      new CustomEvent('immunocal:gallery', {
        bubbles: true,
        detail: { action: 'select', index: selected },
      }),
    );
  };
  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => select(i));
    thumb.disabled = false;
  });
  gallery
    ?.querySelector('.pd-thumbnails')
    ?.addEventListener('keydown', (event) => {
      const e = event as KeyboardEvent;
      if (
        ![
          'ArrowDown',
          'ArrowUp',
          'ArrowLeft',
          'ArrowRight',
          'Home',
          'End',
        ].includes(e.key)
      )
        return;
      e.preventDefault();
      const index = thumbs.indexOf(document.activeElement as HTMLButtonElement);
      select(
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? frames.length - 1
            : index + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1),
        true,
      );
    });
  frames.forEach((frame) => {
    frame.addEventListener('click', () => {
      opener = frame;
      syncLarge();
      dialog?.showModal();
      root.dispatchEvent(
        new CustomEvent('immunocal:gallery', {
          bubbles: true,
          detail: { action: 'zoom', index: selected },
        }),
      );
    });
    frame.disabled = false;
  });
  root
    .querySelector('[data-gallery-close]')
    ?.addEventListener('click', () => dialog?.close());
  root
    .querySelector('[data-gallery-prev]')
    ?.addEventListener('click', () => select(selected - 1));
  root
    .querySelector('[data-gallery-next]')
    ?.addEventListener('click', () => select(selected + 1));
  dialog?.addEventListener('close', () =>
    (frames[selected] || opener)?.focus(),
  );
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close();
    }
  });
  dialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      select(selected + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
}
