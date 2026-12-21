import { test, expect } from '@playwright/test';
test('mobile navigation reaches the product catalogue and product pages', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await page
    .locator('#navigation')
    .getByRole('link', { name: 'Productos', exact: true })
    .click();
  await page
    .locator('.product-info h3 a')
    .filter({ hasText: 'Immunocal Platinum' })
    .click();
  await expect(page).toHaveURL(/\/productos\/immunocal-platinum\//);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Immunocal Platinum',
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test('nonessential tags are blocked until category consent and revoked independently', async ({
  page,
}) => {
  const requests: string[] = [];
  await page.route('https://www.googletagmanager.com/**', async (route) => {
    requests.push(route.request().url());
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: '/* Test stub: no external vendor tags. */',
    });
  });
  await page.goto('/');
  expect(requests).toHaveLength(0);
  await page.getByRole('button', { name: 'Rechazar', exact: true }).click();
  expect(requests).toHaveLength(0);
  await page
    .getByRole('button', { name: 'Preferencias de cookies', exact: true })
    .click();
  await page.locator('#consent-analytics').check();
  await page.getByRole('button', { name: 'Guardar preferencias' }).click();
  await expect.poll(() => requests.length).toBe(1);
  const events = await page.evaluate(() => window.dataLayer);
  expect(
    events.filter(
      (e) =>
        typeof e === 'object' &&
        e !== null &&
        'event' in e &&
        e.event === 'page_view',
    ),
  ).toHaveLength(1);
  const preference = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('consultores-consent-v1')!),
  );
  expect(preference.marketing).toBe(false);
  await page
    .getByRole('button', { name: 'Preferencias de cookies', exact: true })
    .click();
  await page.locator('#consent-analytics').uncheck();
  await Promise.all([
    page.waitForEvent('load'),
    page.getByRole('button', { name: 'Guardar preferencias' }).click(),
  ]);
  expect(requests).toHaveLength(1);
});
test('WhatsApp links reach Hilda without lead forms', async ({ page }) => {
  for (const path of ['/oportunidad-de-negocio/', '/productos/']) {
    await page.goto(path);
    await expect(
      page.locator('a[href^="https://wa.me/51943205979?"]').first(),
    ).toBeVisible();
    await expect(page.locator('input[name="phone"]')).toHaveCount(0);
  }
});
test('desktop navigation remains usable with the keyboard', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const link = page
    .locator('#navigation')
    .getByRole('link', { name: 'Productos', exact: true });
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/productos\/$/);
});

test('product dropdown exposes every product while its heading still opens the catalogue', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const toggle = page.getByRole('button', {
    name: 'Mostrar productos',
    exact: true,
  });
  await expect(toggle).toBeVisible();
  await page.locator('.e-products-link').hover();
  const panel = page.locator('#navigation-products');
  await expect(panel).toBeVisible();
  await expect(panel.locator('ul a')).toHaveCount(8);
  await panel
    .getByRole('link', { name: 'Immunocal Platinum', exact: true })
    .click();
  await expect(page).toHaveURL(/\/productos\/immunocal-platinum\//);
  await page.locator('.e-products-link').click();
  await expect(page).toHaveURL(/\/productos\/$/);
  await expect(toggle).toBeVisible();
  await toggle.focus();
  await page.keyboard.press('ArrowDown');
  await expect(panel.locator('ul a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('mobile products disclosure keeps the catalogue and product links independent', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await page
    .getByRole('button', { name: 'Mostrar productos', exact: true })
    .click();
  const panel = page.locator('#navigation-products');
  await expect(panel.locator('ul a')).toHaveCount(8);
  await panel
    .getByRole('link', { name: 'Immunotec Café', exact: true })
    .click();
  await expect(page).toHaveURL(/\/productos\/immunotec-cafe\//);
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await page.locator('.e-products-link').click();
  await expect(page).toHaveURL(/\/productos\/$/);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test('product gallery keeps vertical thumbnails, supports keyboard and restores focus after zoom', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/productos/immunocal-original/');
  const thumbs = page.locator('[data-gallery-go]');
  expect(await thumbs.count()).toBeGreaterThanOrEqual(2);
  await thumbs.nth(1).click();
  await expect(thumbs.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-gallery-frame="1"]')).toBeVisible();
  await thumbs.nth(1).focus();
  await page.keyboard.press('ArrowDown');
  await expect(thumbs.nth(2)).toBeFocused();
  await page.locator('[data-gallery-frame="2"]').click();
  await expect(page.locator('[data-gallery-dialog]')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-gallery-frame="3"]')).toBeFocused();
  const boxes = await page.locator('[data-pd-gallery]').evaluate((root) => {
    const thumbnail = root
      .querySelector('.pd-thumbnails')!
      .getBoundingClientRect();
    const image = root
      .querySelector('.pd-gallery-stage')!
      .getBoundingClientRect();
    return {
      left: thumbnail.right <= image.left,
      aligned: Math.abs(thumbnail.top - image.top) < 1,
    };
  });
  expect(boxes).toEqual({ left: true, aligned: true });
});

test('product details show composition and preparation with buying questions and responsive galleries', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/productos/immunocal-original/');
  await expect(
    page.getByRole('heading', { name: 'Resuelve tus dudas sobre Original' }),
  ).toBeVisible();
  await expect(
    page
      .locator('.pd-question > summary')
      .filter({ hasText: '¿Qué cambia si elijo Platinum?' }),
  ).toBeVisible();
  await expect(page.locator('#ingredientes .pd-ingredients')).toBeVisible();
  await expect(page.locator('#preparacion .pd-preparation')).toBeVisible();
  await page.locator('.pd-section-links a[href="#preparacion"]').click();
  await expect(page.locator('#preparacion')).toBeInViewport();
  await expect(page.locator('#preparacion')).toContainText('30 ml');
  await expect(page.locator('#preparacion')).toContainText('15 segundos');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test('enlarged gallery images stay fully inside the viewer in portrait, landscape and square formats', async ({
  page,
}) => {
  const cases = [
    { id: 'immunocal-original', last: true },
    { id: 'immunocal-optimizer', last: true },
    { id: 'immunocal-sport', last: false },
  ];
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    for (const item of cases) {
      await page.goto(`/productos/${item.id}/`);
      const thumbs = page.locator('[data-gallery-go]');
      await (item.last ? thumbs.last() : thumbs.first()).click();
      await page.locator('[data-gallery-frame]:not([hidden])').click();
      await expect(page.locator('[data-gallery-dialog]')).toBeVisible();
      const fits = await page
        .locator('[data-gallery-large]')
        .evaluate((viewer) => {
          const image = viewer.querySelector('img')!;
          const bounds = viewer.getBoundingClientRect();
          const picture = image.getBoundingClientRect();
          return (
            picture.top >= bounds.top - 1 &&
            picture.left >= bounds.left - 1 &&
            picture.bottom <= bounds.bottom + 1 &&
            picture.right <= bounds.right + 1 &&
            picture.bottom <= window.innerHeight &&
            picture.right <= window.innerWidth
          );
        });
      expect(
        fits,
        `${item.id} at ${viewport.width}px must show the entire image`,
      ).toBe(true);
      await page.keyboard.press('Escape');
    }
  }
});

test('cookie choices stay in a compact nonmodal panel and removed footer pages are absent', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#consent-banner')).toBeVisible();
  await expect(page.locator('#consent-dialog')).toHaveCount(0);
  await expect(
    page.locator('footer a[href="/contacto/"], footer a[href^="/legal/"]'),
  ).toHaveCount(0);
  const box = await page.locator('#consent-banner').boundingBox();
  expect(box!.height).toBeLessThan(240);
  await page.getByRole('button', { name: 'Opciones', exact: true }).click();
  await expect(page.locator('#consent-preferences')).toBeVisible();
  expect(await page.evaluate(() => !!document.querySelector(':modal'))).toBe(
    false,
  );
  await page.getByRole('button', { name: 'Cerrar aviso de cookies' }).click();
  await expect(page.locator('#consent-banner')).toBeHidden();
  const choice = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('consultores-consent-v1')!),
  );
  expect(choice.analytics).toBe(false);
  expect(choice.marketing).toBe(false);
});

import { indexablePaths } from '../src/config/seo';
for (const width of [320, 360, 375, 390, 414, 768, 1024, 1440, 1920]) {
  test(`responsive routes at ${width}px`, async ({ page }) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height: 900 });
    await page.route('https://**/*', (route) => route.abort());
    for (const path of [...indexablePaths, '/404']) {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        path,
      ).toBeLessThanOrEqual(1);
      await expect(page.locator('iframe')).toHaveCount(0);
      if (path === '/')
        await expect(
          page.locator(
            '.hero-slide.is-active .campaign-actions [data-event="whatsapp_click"]',
          ),
        ).toHaveCount(1);
    }
  });
}
test('video activation preserves the start time and mobile contact avoids consent', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.route('https://**/*', (route) => route.abort());
  await page.goto('/productos/immunocal-original/');
  await expect(page.locator('[data-mobile-buy]')).toBeHidden();
  await page.getByRole('button', { name: 'Rechazar', exact: true }).click();
  await page.locator('#preguntas').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-mobile-buy]')).toBeVisible();
  const preview = page.locator('.video-preview').first();
  await preview.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.video-frame iframe')).toHaveAttribute(
    'src',
    /start=14/,
  );
});
