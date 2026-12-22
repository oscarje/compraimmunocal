import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { createContext, SourceTextModule } from 'node:vm';
import { CONSENT_KEY } from '../src/lib/analytics/core.ts';

async function fixture(
  enabled = true,
  initial?: { analytics: boolean; marketing: boolean },
  search = '?utm_source=google&email=personal@example.com',
  previousCampaign?: string,
) {
  const storage = new Map<string, string>();
  if (previousCampaign)
    storage.set('consultores-attribution', previousCampaign);
  if (initial)
    storage.set(
      CONSENT_KEY,
      JSON.stringify({ version: 1, ...initial, savedAt: Date.now() }),
    );
  const callbacks = new Map<string, (event: unknown) => void>();
  const requested: string[] = [];
  const pageWindow: {
    dataLayer: unknown[];
    setInterval: () => number;
    clearInterval: () => void;
    addEventListener: (
      name: string,
      callback: (event: unknown) => void,
    ) => void;
  } = {
    dataLayer: [],
    addEventListener: (name, cb) => callbacks.set('window:' + name, cb),
    setInterval: () => 1,
    clearInterval: () => {},
  };
  const mockStorage = {
    getItem: (key: string) => storage.get(key) || null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  };
  const context = createContext({
    AbortController,
    performance: { now: () => 0 },
    innerHeight: 900,
    innerWidth: 1440,
    URLSearchParams,
    URL,
    console,
    window: pageWindow,
    localStorage: mockStorage,
    sessionStorage: mockStorage,
    location: {
      pathname: '/productos/immunocal-original/',
      origin: 'https://site.test',
      search,
      reload: () => {},
    },
    document: {
      hidden: false,
      hasFocus: () => true,
      querySelectorAll: () => [],
      documentElement: { dataset: {} },
      querySelector: (selector: string) => {
        if (selector === '#analytics-config')
          return {
            content: 'GTM-TEST123',
            dataset: {
              enabled: String(enabled),
              pageType: 'product',
            },
          };
        if (selector === '[data-product-view]')
          return {
            dataset: {
              productView: 'immunocal-original',
              itemName: 'Immunocal Original',
              itemCategory: 'Proteína de suero',
            },
          };
        return null;
      },
      createElement: () => ({}),
      head: { append: (script: { src: string }) => requested.push(script.src) },
      addEventListener: (name: string, cb: (event: unknown) => void) =>
        callbacks.set(name, cb),
    },
  });
  const coreSource = await readFile(
    new URL('../src/lib/analytics/core.ts', import.meta.url),
    'utf8',
  );
  const clientSource = await readFile(
    new URL('../src/lib/analytics/client.ts', import.meta.url),
    'utf8',
  );
  const core = new SourceTextModule(stripTypeScriptTypes(coreSource), {
    context,
  });
  const client = new SourceTextModule(stripTypeScriptTypes(clientSource), {
    context,
  });
  const engagementSource = await readFile(
    new URL('../src/lib/analytics/engagement.ts', import.meta.url),
    'utf8',
  );
  const engagement = new SourceTextModule(
    stripTypeScriptTypes(engagementSource),
    { context },
  );
  await client.link(async (specifier) =>
    specifier.includes('engagement') ? engagement : core,
  );
  await client.evaluate();
  const events = () =>
    pageWindow.dataLayer.filter(
      (x): x is Record<string, unknown> =>
        typeof x === 'object' &&
        x !== null &&
        'event' in x &&
        !['analytics_ready', 'consent_updated'].includes(
          String((x as Record<string, unknown>).event),
        ),
    );
  return {
    requested,
    storage,
    events,
    layer: pageWindow.dataLayer,
    consent: (analytics: boolean, marketing: boolean) => {
      storage.set(
        CONSENT_KEY,
        JSON.stringify({
          version: 1,
          analytics,
          marketing,
          savedAt: Date.now(),
        }),
      );
      callbacks.get('consultores:consent')?.({});
    },
    gallery: () =>
      callbacks.get('immunocal:gallery')?.({
        detail: { action: 'select', index: 2 },
      }),
    video: () =>
      callbacks.get('immunocal:video')?.({ detail: { section: 'home_video' } }),
    click: (
      eventName = 'whatsapp_click',
      contactChannel?: string,
      contactType = 'product',
    ) =>
      callbacks.get('click')?.({
        target: {
          closest: (selector: string) =>
            selector === '[data-event]'
              ? {
                  dataset: {
                    event: eventName,
                    contactChannel,
                    productId: 'immunocal-original',
                    placement: 'product_detail',
                    contactType,
                  },
                }
              : null,
        },
      }),
  };
}

test('executed analytics code makes no tag request or tracked event before consent', async () => {
  const f = await fixture();
  assert.equal(f.requested.length, 0);
  assert.equal(f.events().length, 0);
  assert.equal(f.storage.has('consultores-attribution'), false);
  f.click();
  assert.equal(f.events().length, 0);
  f.consent(false, false);
  assert.equal(f.requested.length, 0);
});
test('analytics consent loads GTM once, tracks one page, sanitizes URL and separates clicks', async () => {
  const f = await fixture();
  f.consent(true, false);
  f.consent(true, false);
  assert.deepEqual(f.requested, [
    'https://www.googletagmanager.com/gtm.js?id=GTM-TEST123',
  ]);
  assert.equal(f.events().filter((e) => e.event === 'gtm.js').length, 1);
  assert.equal(f.events().filter((e) => e.event === 'page_view').length, 1);
  assert.equal(f.events().filter((e) => e.event === 'view_item').length, 1);
  const view = f.events().find((e) => e.event === 'page_view')!;
  assert.equal(
    view.page_location,
    'https://site.test/productos/immunocal-original/',
  );
  assert.equal(view.page_referrer, '');
  assert.ok(!JSON.stringify(f.events()).includes('personal@example.com'));
  assert.equal(
    f.storage.get('consultores-attribution'),
    '{"utm_source":"google"}',
  );
  f.click();
  assert.equal(
    f.events().filter((e) => e.event === 'whatsapp_click').length,
    1,
  );
  assert.equal(f.events().filter((e) => e.event === 'generate_lead').length, 0);
  assert.equal(f.events().filter((e) => e.event === 'purchase').length, 0);
  const count = f.events().length;
  f.consent(false, false);
  f.click();
  assert.equal(f.events().length, count);
  assert.equal(f.storage.has('consultores-attribution'), false);
});
test('configuration off overrides stored consent and marketing alone does not grant analytics', async () => {
  const off = await fixture(false, { analytics: true, marketing: true });
  assert.equal(off.requested.length, 0);
  assert.equal(off.events().length, 0);
  const marketing = await fixture();
  marketing.consent(false, true);
  assert.equal(marketing.requested.length, 1);
  assert.equal(
    marketing.events().filter((e) => e.event === 'page_view').length,
    0,
  );
  marketing.click();
  assert.equal(
    marketing.events().filter((e) => e.event === 'whatsapp_click').length,
    0,
  );
});

test('premium hero, selector and contact intent events require consent and remain distinct', async () => {
  const f = await fixture();
  for (const event of [
    'hero_cta_click',
    'product_finder_select',
    'contact_intent_click',
  ])
    f.click(event);
  assert.equal(f.events().length, 0);
  f.consent(true, false);
  for (const event of [
    'hero_cta_click',
    'product_finder_select',
    'contact_intent_click',
  ]) {
    f.click(event);
    assert.equal(f.events().filter((e) => e.event === event).length, 1);
  }
  assert.equal(f.events().filter((e) => e.event === 'page_view').length, 1);
  assert.equal(
    f.events().filter((e) => e.event === 'whatsapp_click').length,
    0,
  );
  assert.equal(f.events().filter((e) => e.event === 'generate_lead').length, 0);
});

test('business opportunity CTA events require consent and do not simulate leads', async () => {
  const f = await fixture();
  f.click('business_opportunity_cta_click');
  f.click('business_opportunity_secondary_cta_click', 'whatsapp');
  assert.equal(f.events().length, 0);
  f.consent(true, false);
  f.click('business_opportunity_cta_click');
  f.click('business_opportunity_secondary_cta_click', 'whatsapp');
  assert.equal(
    f.events().filter((e) => e.event === 'business_opportunity_cta_click')
      .length,
    1,
  );
  assert.equal(
    f
      .events()
      .filter((e) => e.event === 'business_opportunity_secondary_cta_click')
      .length,
    1,
  );
  const whatsapp = f.events().filter((e) => e.event === 'whatsapp_click');
  assert.equal(whatsapp.length, 1);
  assert.equal(whatsapp[0]?.contact_type, 'recruitment');
  assert.equal(f.events().filter((e) => e.event === 'generate_lead').length, 0);
  assert.equal(
    f.events().filter((e) => e.event === 'recruitment_cta_click').length,
    0,
  );
});

test('analytics readiness fires on category grant, including after marketing-only container load', async () => {
  const f = await fixture();
  f.consent(false, true);
  f.consent(true, true);
  f.consent(true, true);
  assert.equal(f.requested.length, 1);
  assert.equal(
    f.layer.filter(
      (entry) => (entry as Record<string, unknown>).event === 'analytics_ready',
    ).length,
    1,
  );
  assert.equal(
    f.events().filter((event) => event.event === 'page_view').length,
    1,
  );
  assert.equal(
    f.events().find((event) => event.event === 'page_view')?.campaign_source,
    'google',
  );
});

test('video and contact signals are consented, distinct and never sales', async () => {
  const f = await fixture();
  f.video();
  f.click();
  assert.equal(f.events().length, 0);
  f.consent(true, false);
  f.video();
  f.click();
  f.click('whatsapp_click', undefined, 'recruitment');
  const count = (name: string) =>
    f.events().filter((e) => e.event === name).length;
  assert.equal(count('video_play'), 1);
  assert.equal(count('whatsapp_click'), 2);
  assert.equal(count('business_contact_click'), 1);
  assert.equal(count('product_contact_click'), 1);
  assert.equal(count('purchase'), 0);
  assert.equal(count('generate_lead'), 0);
  assert.ok(!JSON.stringify(f.events()).includes('personal@example.com'));
});

test('internal visits preserve sanitized attribution and one event per gallery selection', async () => {
  const next = await fixture(
    true,
    { analytics: true, marketing: false },
    '',
    JSON.stringify({
      utm_source: 'instagram',
      utm_term: 'private@example.com',
    }),
  );
  next.gallery();
  next.click('select_item');
  next.click('official_store_click');
  for (const type of [
    'page_view',
    'view_item',
    'product_gallery_select',
    'select_item',
    'official_store_click',
  ]) {
    const items = next.events().filter((e) => e.event === type);
    assert.equal(items.length, 1, type);
    assert.equal(items[0]?.campaign_source, 'instagram');
    assert.equal(items[0]?.campaign_term, undefined);
  }
  assert.equal(
    next.events().find((e) => e.event === 'product_gallery_select')
      ?.image_index,
    3,
  );
});

test('GTM import routes consented events once to the requested GA4 stream', async () => {
  const { containerVersion: container } = JSON.parse(
    await readFile(
      new URL('../docs/analytics/GTM-K3GTTVRT.json', import.meta.url),
      'utf8',
    ),
  );
  assert.equal(container.container.publicId, 'GTM-K3GTTVRT');
  assert.equal(container.tag.length, 2);
  const [config, events] = container.tag;
  for (const tag of container.tag) {
    assert.equal(tag.parameter[0].value, 'G-TQ6SQJ9NSJ');
    assert.equal(
      tag.consentSettings.consentType.list[0].value,
      'analytics_storage',
    );
  }
  assert.equal(config.parameter[1].list[0].map[0].value, 'send_page_view');
  assert.equal(config.parameter[1].list[0].map[1].value, 'false');
  assert.equal(events.parameter[1].value, '{{Event}}');
  const names = new Set(
    container.variable.map((v: { name: string }) => v.name),
  );
  for (const [, name] of JSON.stringify(container.tag).matchAll(
    /{{(DLV - [a-z_]+)}}/g,
  ))
    assert.ok(names.has(name));
  const [ready, allowed] = container.trigger;
  assert.equal(
    ready.customEventFilter[0].parameter[1].value,
    'analytics_ready',
  );
  const filter = new RegExp(allowed.customEventFilter[0].parameter[1].value);
  const f = await fixture();
  f.consent(true, false);
  f.consent(true, false);
  f.click();
  const forwarded = f.events().filter((e) => filter.test(String(e.event)));
  for (const name of ['page_view', 'view_item', 'whatsapp_click'])
    assert.equal(forwarded.filter((e) => e.event === name).length, 1);
  for (const name of [
    'analytics_ready',
    'consent_updated',
    'gtm.js',
    'purchase',
    'generate_lead',
  ])
    assert.equal(filter.test(name), false);
});
