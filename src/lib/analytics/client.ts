import { startEngagementTracking } from './engagement';
import {
  CONSENT_KEY,
  campaignAttribution,
  cleanPath,
  cleanReferrer,
  parseConsent,
  safeIdentifier,
  type Consent,
  type EventName,
  type ProductItem,
} from './core';
declare global {
  interface Window {
    dataLayer: unknown[];
  }
}
const config = document.querySelector<HTMLElement>('#analytics-config');
const enabled = config?.dataset.enabled === 'true';
let consent: Consent | null = null;
let loaded = false;
let viewed = false;
let stopEngagement: (() => void) | undefined;
let campaignParams: Record<string, string> = {};
const interactedDetails = new WeakSet<Element>();
function read(key: string, session = false) {
  try {
    return (session ? sessionStorage : localStorage).getItem(key);
  } catch {
    return null;
  }
}
function removeAttribution() {
  try {
    sessionStorage.removeItem('consultores-attribution');
  } catch {
    /* Storage can be unavailable. */
  }
}
function command(...args: unknown[]) {
  window.dataLayer ??= [];
  void args;
  // GTM Consent Mode consumes the native gtag Arguments command format.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}
command('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
});
function track(event: EventName, params: Record<string, unknown> = {}) {
  if (!enabled || !consent?.analytics) return;
  // No arbitrary payloads, URL queries, referrers, form values or personal data.
  window.dataLayer ??= [];
  const product = document.querySelector<HTMLElement>('[data-product-view]');
  window.dataLayer.push({
    event,
    page_location: location.origin + cleanPath(location.pathname),
    page_path: cleanPath(location.pathname),
    page_referrer: cleanReferrer(document.referrer || '', location.origin),
    page_type: safeIdentifier(config?.dataset.pageType) || 'information',
    product_id: safeIdentifier(product?.dataset.productView) || 'general',
    section_id: 'none',
    contact_type: 'none',
    intent: 'none',
    source_section: 'none',
    placement: 'none',
    detail_id: 'none',
    image_index: 0,
    attention_seconds: 0,
    percent_scrolled: 0,
    destination_path: '',
    items: [],
    item_list_id: 'none',
    ...campaignParams,
    ...params,
  });
}
export function trackPageView(pageType: string) {
  track('page_view', {
    page_type: safeIdentifier(pageType),
    page_path: cleanPath(location.pathname),
  });
}
export function trackProductView(item: ProductItem) {
  track('view_item', { items: [item] });
}
export function trackProductSelection(item: ProductItem) {
  track('select_item', {
    item_list_id: 'products',
    product_id: safeIdentifier(item.item_id),
    items: [item],
  });
}
export function trackContactClick(productId: string, placement: string) {
  track('product_contact_click', {
    product_id: safeIdentifier(productId),
    placement: safeIdentifier(placement),
  });
}
export function trackRecruitmentInterest(placement: string) {
  track('recruitment_cta_click', { placement: safeIdentifier(placement) });
}
export function trackOfficialOutboundClick(
  productId: string,
  placement: string,
) {
  track('official_store_click', {
    product_id: safeIdentifier(productId),
    placement: safeIdentifier(placement),
  });
}
function applyConsent(value: Consent | null) {
  const wasAnalytics = !!consent?.analytics;
  consent = value;
  if (!enabled || !value?.analytics) {
    stopEngagement?.();
    stopEngagement = undefined;
    campaignParams = {};
  }
  document.documentElement.dataset.analyticsConsent = String(
    !!value?.analytics,
  );
  command('consent', 'update', {
    analytics_storage: value?.analytics ? 'granted' : 'denied',
    ad_storage: value?.marketing ? 'granted' : 'denied',
    ad_user_data: value?.marketing ? 'granted' : 'denied',
    ad_personalization: value?.marketing ? 'granted' : 'denied',
  });
  window.dataLayer.push({
    event: 'consent_updated',
    analytics_allowed: !!value?.analytics,
    marketing_allowed: !!value?.marketing,
  });
  if (!value?.analytics) removeAttribution();
  if (
    enabled &&
    (value?.analytics || value?.marketing) &&
    !loaded &&
    /^GTM-[A-Z0-9]+$/.test(config?.dataset.gtm || '')
  ) {
    loaded = true;
    // Deliberately no gtm.js event: standard All Pages tags must not fire a second GA4 page_view.
    window.dataLayer.push({
      'gtm.start': Date.now(),
      event: 'consented_container_load',
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${config?.dataset.gtm}`;
    script.id = 'consultores-gtm';
    document.head.append(script);
  }
  if (enabled && value?.analytics) {
    const campaign = campaignAttribution(location.search);
    // Identifiers only. Never preserve the full query string or append UTMs to third-party links.
    if (Object.keys(campaign).length)
      try {
        sessionStorage.setItem(
          'consultores-attribution',
          JSON.stringify(campaign),
        );
      } catch {
        /* Optional storage. */
      }
    const stored = Object.keys(campaign).length
      ? JSON.stringify(campaign)
      : read('consultores-attribution', true);
    if (stored)
      try {
        const parsed = JSON.parse(stored) as Record<string, string>;
        const sanitized = campaignAttribution(
          new URLSearchParams(parsed).toString(),
        );
        campaignParams = {};
        for (const [utm, key] of Object.entries({
          utm_source: 'campaign_source',
          utm_medium: 'campaign_medium',
          utm_campaign: 'campaign_name',
          utm_content: 'campaign_content',
          utm_term: 'campaign_term',
        })) {
          if (sanitized[utm]) campaignParams[key] = sanitized[utm];
        }
        window.dataLayer.push({ campaign_attribution: sanitized });
      } catch {
        removeAttribution();
      }
    if (!wasAnalytics) {
      window.dataLayer.push({
        event: 'analytics_ready',
        page_location: location.origin + cleanPath(location.pathname),
        page_referrer: cleanReferrer(document.referrer || '', location.origin),
        ...campaignParams,
      });
    }
    if (!stopEngagement) stopEngagement = startEngagementTracking(track);
    if (!viewed) {
      viewed = true;
      trackPageView(config?.dataset.pageType || 'information');
      const product = document.querySelector<HTMLElement>(
        '[data-product-view]',
      );
      if (product)
        trackProductView({
          item_id: product.dataset.productView || '',
          item_name: product.dataset.itemName || '',
          item_category: product.dataset.itemCategory || '',
        });
      if (config?.dataset.pageType === 'recruitment')
        track('recruitment_page_view', {
          page_path: cleanPath(location.pathname),
        });
    }
  }
}
applyConsent(parseConsent(read(CONSENT_KEY)));
document.addEventListener('consultores:consent', () =>
  applyConsent(parseConsent(read(CONSENT_KEY))),
);
window.addEventListener('storage', (event) => {
  if (event.key === CONSENT_KEY || event.key === null) {
    const next = parseConsent(event.newValue);
    const revoke =
      (consent?.analytics && !next?.analytics) ||
      (consent?.marketing && !next?.marketing);
    applyConsent(next);
    if (revoke) location.reload();
  }
});
document.addEventListener('click', (event) => {
  const summary = (event.target as Element).closest('summary');
  const detail = summary?.closest('[data-analytics-detail]');
  if (detail) interactedDetails.add(detail);
  const target = (event.target as Element).closest<HTMLElement>('[data-event]');
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (link && !target && enabled && consent?.analytics) {
    const url = new URL(link.href, location.origin);
    if (url.origin === location.origin) {
      const destination = cleanPath(url.pathname);
      if (destination !== '/404/' && url.pathname !== location.pathname) {
        track('navigation_click', {
          destination_path: destination,
          placement: link.closest('header')
            ? 'header'
            : link.closest('footer')
              ? 'footer'
              : 'content',
          product_id: safeIdentifier(link.dataset.productId) || 'general',
        });
      }
    }
  }
  if (!target) return;
  const productId = target.dataset.productId || 'general';
  const placement = target.dataset.placement || 'content';
  switch (target.dataset.event) {
    case 'business_opportunity_cta_click':
      track('business_opportunity_cta_click', {
        placement: safeIdentifier(placement),
      });
      if (target.dataset.contactChannel === 'whatsapp')
        track('whatsapp_click', {
          contact_type: 'recruitment',
          product_id: 'general',
        });
      break;
    case 'business_opportunity_secondary_cta_click':
      track('business_opportunity_secondary_cta_click', {
        placement: safeIdentifier(placement),
        contact_channel:
          target.dataset.contactChannel === 'whatsapp'
            ? 'whatsapp'
            : 'information',
      });
      if (target.dataset.contactChannel === 'whatsapp')
        track('whatsapp_click', {
          contact_type: 'recruitment',
          product_id: 'general',
        });
      break;
    case 'hero_cta_click':
      track('hero_cta_click', {
        product_id: safeIdentifier(productId),
        placement: safeIdentifier(placement),
      });
      break;
    case 'product_finder_select':
      track('product_finder_select', {
        product_id: safeIdentifier(productId),
        placement: safeIdentifier(placement),
      });
      break;
    case 'contact_intent_click':
      track('contact_intent_click', {
        product_id: safeIdentifier(productId),
        placement: safeIdentifier(placement),
      });
      break;
    case 'select_item':
      trackProductSelection({
        item_id: productId,
        item_name: target.dataset.itemName || '',
      });
      break;
    case 'official_store_click':
      trackOfficialOutboundClick(productId, placement);
      break;
    case 'recruitment_cta_click':
      trackRecruitmentInterest(placement);
      break;
    case 'view_ingredients':
      track('view_ingredients', { product_slug: safeIdentifier(productId) });
      break;
    case 'whatsapp_click': {
      const business =
        target.dataset.intent === 'opportunity' ||
        target.dataset.contactType === 'recruitment';
      const intent = business
        ? 'opportunity'
        : productId === 'general'
          ? 'general'
          : 'product';
      track('whatsapp_click', {
        placement: safeIdentifier(placement),
        source_section: safeIdentifier(
          target.dataset.sourceSection || placement,
        ),
        product_slug: safeIdentifier(productId),
        intent,
        contact_type: business ? 'recruitment' : intent,
        product_id: safeIdentifier(productId),
      });
      if (business)
        track('business_contact_click', {
          placement: safeIdentifier(placement),
        });
      else if (productId !== 'general') trackContactClick(productId, placement);
      break;
    }
  }
});

document.addEventListener('immunocal:video', (event) => {
  const section = safeIdentifier((event as CustomEvent).detail?.section);
  if (section) track('video_play', { section_id: section });
});
// Manual carousel navigation is interest, never a product view or a sale.
document.addEventListener('immunocal:hero-change', (event) => {
  const detail = (
    event as CustomEvent<{
      slideId?: string;
      productId?: string;
      method?: string;
    }>
  ).detail;
  if (
    !detail ||
    !['previous', 'next', 'indicator', 'keyboard', 'swipe'].includes(
      detail.method || '',
    )
  )
    return;
  track('hero_slide_select', {
    slide_id: safeIdentifier(detail.slideId),
    product_id: safeIdentifier(detail.productId),
    method: safeIdentifier(detail.method),
  });
});

// Details use native toggle events; only an explicit closed-to-open interaction counts.
document.addEventListener(
  'toggle',
  (event) => {
    const detail = event.target as HTMLDetailsElement;
    if (!interactedDetails.has(detail)) return;
    interactedDetails.delete(detail);
    if (!detail.open || !detail.matches('[data-analytics-detail]')) return;
    track('product_detail_open', {
      detail_id: safeIdentifier(detail.dataset.analyticsDetail),
    });
  },
  true,
);
document.addEventListener('immunocal:gallery', (event) => {
  const detail = (event as CustomEvent<{ action: string; index: number }>)
    .detail;
  if (
    !detail ||
    !Number.isInteger(detail.index) ||
    detail.index < 0 ||
    detail.index > 30
  )
    return;
  if (detail.action !== 'select' && detail.action !== 'zoom') return;
  track(
    detail.action === 'zoom'
      ? 'product_gallery_zoom'
      : 'product_gallery_select',
    { image_index: detail.index + 1 },
  );
});
