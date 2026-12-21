import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canIndex,
  canonicalUrl,
  siteOrigin,
  serializeSchema,
  pageGraph,
  indexablePaths,
  productSEO,
} from '../src/config/seo.ts';

test('canonical URLs normalize origin and trailing slash without tracking parameters', () => {
  assert.equal(
    canonicalUrl('/productos/?utm_source=google#ficha', 'https://site.test/'),
    'https://site.test/productos/',
  );
  assert.equal(
    canonicalUrl('/productos', 'https://site.test/'),
    'https://site.test/productos/',
  );
  assert.equal(
    canonicalUrl('/404.html', 'https://site.test'),
    'https://site.test/404.html',
  );
  assert.throws(() => siteOrigin('https://site.test/private?token=secret'));
  assert.throws(() => siteOrigin('https://user:secret@site.test'));
  assert.throws(() => canonicalUrl('//other.test/path', 'https://site.test'));
});
test('structured data preserves values while preventing closing script injection', () => {
  const value = { description: '</script><script>alert(1)</script>' };
  const serialized = serializeSchema(value);
  assert.ok(!serialized.includes('</script>'));
  assert.deepEqual(JSON.parse(serialized), value);
});
test('product page graph links website, product and three breadcrumb levels without fabricated sales', () => {
  const graph = pageGraph({
    path: '/productos/immunocal-original/',
    base: 'https://site.test',
    title: 'Immunocal Original',
    description: 'Información de la fórmula',
    siteName: 'Consultora independiente',
    image: 'https://site.test/product.webp',
    schema: {
      '@type': 'ItemPage',
      mainEntity: { '@type': 'Product', name: 'Immunocal Original' },
    },
  });
  const page = graph['@graph'][1]!;
  assert.equal(page['@type'], 'ItemPage');
  assert.equal(page.url, 'https://site.test/productos/immunocal-original/');
  const breadcrumbs = graph['@graph'][2] as {
    itemListElement: { position: number; item: string }[];
  };
  assert.equal(breadcrumbs.itemListElement.length, 3);
  assert.equal(
    breadcrumbs.itemListElement[1]!.item,
    'https://site.test/productos/',
  );
  assert.doesNotMatch(JSON.stringify(graph), /Offer|AggregateRating|Review/);
});
test('only current editorial routes are indexable and every product has unique metadata', () => {
  assert.equal(indexablePaths.size, 12);
  for (const path of [
    '/blog/',
    '/sobre-mi/',
    '/404.html',
    '/legal/cookies/',
    '/legal/terminos/',
  ])
    assert.ok(!indexablePaths.has(path));
  assert.equal(Object.keys(productSEO).length, 8);
  assert.equal(
    new Set(Object.values(productSEO).map((item) => item.title)).size,
    8,
  );
  for (const [slug, metadata] of Object.entries(productSEO)) {
    assert.ok(indexablePaths.has(`/productos/${slug}/`));
    assert.ok(
      metadata.description.length >= 100 && metadata.description.length <= 170,
    );
    assert.ok(metadata.title.length <= 65);
  }
});

test('HTTPS sites are indexed automatically, local previews are excluded', () => {
  assert.equal(canIndex('https://site.test'), true);
  assert.equal(canIndex(siteOrigin()), false);
  assert.equal(canIndex('https://localhost'), false);
});
