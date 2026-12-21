import { siteOrigin } from './seo';
const on = (value: unknown) => value === 'true';
export const site = {
  name: 'Immunocal · Consultor independiente',
  locale: 'es-PE',
  currency: 'PEN',
  verified: '2026-11-09',
  url: siteOrigin(
    import.meta.env.PUBLIC_SITE_URL || 'https://consultores.example',
  ),
  commercial: on(import.meta.env.PUBLIC_COMMERCIAL_AUTHORIZED),
  indexing:
    on(import.meta.env.PUBLIC_COMMERCIAL_AUTHORIZED) &&
    on(import.meta.env.PUBLIC_INDEXING_ENABLED),
  whatsapp: on(import.meta.env.PUBLIC_WHATSAPP_ENABLED),
  phone: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '',
  consultant: import.meta.env.PUBLIC_CONSULTANT_NAME || '',
  officialStore: on(import.meta.env.PUBLIC_OFFICIAL_STORE_ENABLED),
  officialUrl: import.meta.env.PUBLIC_OFFICIAL_CONSULTANT_URL || '',
  leads: on(import.meta.env.PUBLIC_LEAD_FORM_ENABLED),
  privacyApproved: on(import.meta.env.PUBLIC_PRIVACY_APPROVED),
  analytics: on(import.meta.env.PUBLIC_ANALYTICS_ENABLED),
  gtm: import.meta.env.PUBLIC_GTM_ID || '',
  verification: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || '',
};
export const sources = {
  catalog: 'https://www.immunotec.com/es-PE/products',
  company: 'https://www.immunotec.com/es-PE',
  history: 'https://www.immunotec.com/who-we-are',
  library: 'https://www.immunotec.com/es-ES/orderhere/studies-and-standards',
  compendium:
    'https://cdn.immunotec.com/docs/dev-test/Immunotec_Clinical-Studies_2024_ESP.pdf',
  plan: 'https://cdn.immunotec.com/docs/SP/PE/CompPlan_booklet.pdf',
  policies: 'https://cdn.immunotec.com/docs/SP/Policies-and-Procedures.pdf',
};
