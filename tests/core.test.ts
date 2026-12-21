import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_TTL,
  parseConsent,
  campaignAttribution,
  cleanPath,
} from '../src/lib/analytics/core.ts';
import { whatsappUrl, officialUrl } from '../src/lib/helpers/contact.ts';
import { onRequest } from '../functions/api/leads.ts';
const config = {
  commercial: true,
  whatsapp: true,
  privacyApproved: true,
  phone: '+51 999 123 456',
  consultant: 'Consultor de prueba',
};
test('WhatsApp requires every approval and a verified identity', () => {
  for (const key of ['commercial', 'whatsapp', 'privacyApproved'] as const)
    assert.equal(whatsappUrl({ ...config, [key]: false }), null);
  assert.equal(whatsappUrl({ ...config, consultant: '' }), null);
  for (const phone of [
    '',
    '51999',
    '51999123456?text=attack',
    '+1 999 123 4567',
  ])
    assert.equal(whatsappUrl({ ...config, phone }), null);
});
test('WhatsApp URL safely encodes product text and never takes visitor details', () => {
  const url = new URL(whatsappUrl(config, 'Immunocal Platinum & Original')!);
  assert.equal(url.hostname, 'wa.me');
  assert.equal(url.pathname, '/51999123456');
  assert.match(url.searchParams.get('text')!, /Platinum & Original/);
  assert.equal([...url.searchParams.keys()].length, 1);
});
test('official store cannot link to arbitrary hosts or schemes', () => {
  assert.equal(
    officialUrl(false, 'https://www.immunotec.com/es-PE/consultor-de-prueba'),
    null,
  );
  for (const url of [
    'javascript:alert(1)',
    'https://www.immunotec.com.attacker.com/',
    'http://www.immunotec.com/',
    'https://user:pass@www.immunotec.com/',
  ])
    assert.equal(officialUrl(true, url), null);
  assert.equal(
    officialUrl(true, 'https://www.immunotec.com/es-PE/consultor-de-prueba'),
    'https://www.immunotec.com/es-PE/consultor-de-prueba',
  );
});
test('consent defaults are denied and malformed or expired preferences are ignored', () => {
  const now = 1800000000000;
  for (const raw of [null, 'invalid', '{}', '{"version":1,"analytics":"true"}'])
    assert.equal(parseConsent(raw, now), null);
  const c = { version: 1, analytics: true, marketing: false, savedAt: now };
  assert.deepEqual(parseConsent(JSON.stringify(c), now), c);
  assert.equal(parseConsent(JSON.stringify(c), now + CONSENT_TTL), null);
  assert.equal(parseConsent(JSON.stringify(c), now - 1), null);
});
test('campaign attribution allows only approved identifier parameters', () => {
  assert.deepEqual(
    campaignAttribution(
      '?utm_source=google&utm_medium=cpc&utm_campaign=pe_original_01&name=Oscar&email=x@y.pe&fbclid=123',
    ),
    { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'pe_original_01' },
  );
  assert.deepEqual(
    campaignAttribution(
      '?utm_content=hello%40example.com&utm_term=51999123456&utm_campaign=two%20words',
    ),
    {},
  );
});
test('page tracking strips query strings and rejects unknown paths', () => {
  assert.equal(
    cleanPath('/productos/immunocal-original/?phone=123#contacto'),
    '/productos/immunocal-original/',
  );
  assert.equal(cleanPath('/private/person@example.com'), '/404/');
  assert.equal(cleanPath('/productos/a-personal-name/'), '/404/');
});
test('lead endpoint always fails closed and does not fake a submission', async () => {
  const response = onRequest();
  assert.equal(response.status, 503);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.match((await response.json()).error, /no habilitada/);
});

test('recruitment contact uses the requested informational message with no invented URL', () => {
  const url = new URL(whatsappUrl(config)!);
  assert.equal(
    url.searchParams.get('text'),
    'Hola, me interesa conocer la oportunidad de negocio como consultor independiente de Immunotec. ¿Podrían brindarme información sobre cómo empezar, los beneficios y los requisitos?',
  );
});

test('referrers retain acquisition origin while stripping queries and private paths', async () => {
  const { cleanReferrer } = await import('../src/lib/analytics/core.ts');
  assert.equal(
    cleanReferrer(
      'https://www.google.com/search?q=private',
      'https://site.test',
    ),
    'https://www.google.com/',
  );
  assert.equal(
    cleanReferrer(
      'https://site.test/productos/?email=person@example.com',
      'https://site.test',
    ),
    'https://site.test/productos/',
  );
  assert.equal(
    cleanReferrer(
      'https://site.test/private/person@example.com',
      'https://site.test',
    ),
    'https://site.test/404/',
  );
  assert.equal(
    cleanReferrer('https://user:secret@example.com/', 'https://site.test'),
    '',
  );
  assert.equal(cleanReferrer('javascript:alert(1)', 'https://site.test'), '');
});
