/** Keeps the catalogue link independent from disclosure on pointer, touch and keyboard. */
export function initProductNavigation(root: HTMLElement): void {
  const toggle = root.querySelector<HTMLButtonElement>(
    '[data-products-toggle]',
  );
  const panel = root.querySelector<HTMLElement>('[data-products-panel]');
  const catalogue = root.querySelector<HTMLAnchorElement>('.e-products-link');
  const nav = root.closest('nav');
  if (!toggle || !panel || !catalogue) return;
  const desktop = window.matchMedia('(min-width: 981px) and (hover: hover)');
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  const setOpen = (open: boolean) => {
    clearTimeout(closeTimer);
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Ocultar productos' : 'Mostrar productos',
    );
  };
  toggle.hidden = false;
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  root.addEventListener('pointerenter', () => {
    if (desktop.matches) setOpen(true);
  });
  root.addEventListener('pointerleave', () => {
    if (desktop.matches && !root.contains(document.activeElement))
      closeTimer = setTimeout(() => setOpen(false), 160);
  });
  root.addEventListener('focusout', () => {
    setTimeout(() => {
      if (!root.contains(document.activeElement)) setOpen(false);
    }, 0);
  });
  root.addEventListener('keydown', (event) => {
    const items = Array.from(panel.querySelectorAll<HTMLAnchorElement>('a'));
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      toggle.focus();
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      const focused = items.indexOf(
        document.activeElement as HTMLAnchorElement,
      );
      if (
        event.target !== toggle &&
        event.target !== catalogue &&
        focused === -1
      )
        return;
      if (panel.hidden && !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      setOpen(true);
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? items.length - 1
            : focused === -1
              ? event.key === 'ArrowDown'
                ? 0
                : items.length - 1
              : (focused +
                  (event.key === 'ArrowDown' ? 1 : -1) +
                  items.length) %
                items.length;
      items[next]?.focus();
    }
  });
  root
    .querySelectorAll('a')
    .forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Node && !root.contains(event.target))
      setOpen(false);
  });
  nav?.addEventListener('navigation:close', () => setOpen(false));
  desktop.addEventListener('change', () => setOpen(false));
}
