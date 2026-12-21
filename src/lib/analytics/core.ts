export type Consent = {
  version: 1;
  analytics: boolean;
  marketing: boolean;
  savedAt: number;
};
export const CONSENT_KEY = 'consultores-consent-v1';
export const CONSENT_TTL = 180 * 24 * 60 * 60 * 1000;
export function parseConsent(
  raw: string | null,
  now = Date.now(),
): Consent | null {
  try {
    const c: unknown = JSON.parse(raw || 'null');
    if (!c || typeof c !== 'object') return null;
    const v = c as Partial<Consent>;
    return v.version === 1 &&
      typeof v.analytics === 'boolean' &&
      typeof v.marketing === 'boolean' &&
      typeof v.savedAt === 'number' &&
      v.savedAt <= now &&
      now - v.savedAt < CONSENT_TTL
      ? (v as Consent)
      : null;
  } catch {
    return null;
  }
}
export const eventKeys = {
  video_play: ['section_id'],
  business_contact_click: ['placement'],
  page_attention: ['attention_seconds'],
  scroll_depth: ['percent_scrolled'],
  section_view: ['section_id', 'product_id'],
  section_attention: ['section_id', 'product_id', 'attention_seconds'],
  product_impression: ['product_id', 'placement'],
  product_gallery_select: ['product_id', 'image_index'],
  product_gallery_zoom: ['product_id', 'image_index'],
  product_detail_open: ['product_id', 'detail_id'],
  navigation_click: ['destination_path', 'placement', 'product_id'],
  business_opportunity_cta_click: ['placement'],
  business_opportunity_secondary_cta_click: ['placement', 'contact_channel'],
  hero_cta_click: ['product_id', 'placement'],
  hero_slide_select: ['slide_id', 'product_id', 'method'],
  product_finder_select: ['product_id', 'placement'],
  contact_intent_click: ['product_id', 'placement'],
  page_view: ['page_type', 'page_path'],
  view_item_list: ['item_list_id', 'items', 'product_id'],
  select_item: ['item_list_id', 'items', 'product_id'],
  view_item: ['items'],
  product_contact_click: ['product_id', 'placement'],
  official_store_click: ['product_id', 'placement'],
  recruitment_page_view: ['page_path'],
  recruitment_cta_click: ['placement'],
  generate_lead: ['lead_type'],
  view_ingredients: ['product_slug'],
  whatsapp_click: [
    'contact_type',
    'product_id',
    'source_section',
    'product_slug',
    'intent',
  ],
} as const;
export type EventName = keyof typeof eventKeys;
export type ProductItem = {
  item_id: string;
  item_name: string;
  item_category?: string;
};
export function safeIdentifier(value: unknown): string | undefined {
  return typeof value === 'string' &&
    /^[a-z0-9_-]{1,80}$/i.test(value) &&
    !/^\d{9,}$/.test(value)
    ? value
    : undefined;
}
export function campaignAttribution(search: string): Record<string, string> {
  const input = new URLSearchParams(search);
  const output: Record<string, string> = {};
  for (const key of [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
  ]) {
    const value = safeIdentifier(input.get(key));
    if (value && !/(?:\d[-_]?){9}/.test(value)) output[key] = value;
  }
  return output;
}
export function cleanPath(path: string): string {
  const pathname = path.split(/[?#]/)[0] || '/';
  const known = new Set([
    '/',
    '/productos/',
    '/productos/immunocal-original/',
    '/productos/immunocal-platinum/',
    '/productos/immunocal-optimizer/',
    '/productos/immunocal-sport/',
    '/productos/immunocal-performance/',
    '/productos/immunocal-omega-gen-v/',
    '/productos/immunocal-probio-3/',
    '/productos/immunotec-cafe/',
    '/ciencia/',
    '/oportunidad-de-negocio/',
  ]);
  return known.has(pathname) ? pathname : '/404/';
}

/** Preserve acquisition source without transmitting query strings or private paths. */
export function cleanReferrer(referrer: string, origin: string): string {
  try {
    const url = new URL(referrer);
    if (
      !['https:', 'http:'].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return '';
    return url.origin === origin
      ? origin + cleanPath(url.pathname)
      : url.origin + '/';
  } catch {
    return '';
  }
}
