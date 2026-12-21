import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve, relative } from 'node:path';
import assert from 'node:assert/strict';
import { indexablePaths, canonicalUrl } from '../src/config/seo.ts';
const root = resolve(process.argv[2] || 'dist');
async function walk(dir) {
  return (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((entry) =>
        entry.isDirectory()
          ? walk(join(dir, entry.name))
          : join(dir, entry.name),
      ),
    )
  ).flat();
}
const files = await walk(root);
const titles = new Set();
const descriptions = new Set();
let origin;
let indexable = 0;
let pages = 0;
for (const file of files.filter((file) => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue;
  pages++;
  const path = '/' + relative(root, file).replace(/index\.html$/, '');
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(
    title && description && canonical,
    `${path}: metadatos incompletos`,
  );
  assert.ok(!titles.has(title), `${path}: título duplicado`);
  assert.ok(!descriptions.has(description), `${path}: descripción duplicada`);
  titles.add(title);
  descriptions.add(description);
  origin ||= new URL(canonical).origin;
  assert.equal(
    canonical,
    canonicalUrl(path, origin),
    `${path}: canonical incorrecto`,
  );
  assert.ok(!new URL(canonical).search && !new URL(canonical).hash);
  assert.equal(
    html.match(/<meta property="og:url" content="([^"]+)"/)?.[1],
    canonical,
  );
  const imageURL = html.match(
    /<meta property="og:image" content="([^"]+)"/,
  )?.[1];
  assert.equal(new URL(imageURL).origin, origin);
  assert.equal(
    html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1],
    imageURL,
  );
  await stat(join(root, decodeURIComponent(new URL(imageURL).pathname)));
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] || '';
  if (robots.startsWith('index,')) {
    assert.ok(
      indexablePaths.has(path),
      `${path}: ruta no publicable indexable`,
    );
    indexable++;
  }
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].map((match) => JSON.parse(match[1]));
  const nodes = schemas.flatMap((schema) => schema['@graph'] || [schema]);
  assert.ok(
    nodes.some((node) => node['@id'] === canonical + '#webpage'),
    `${path}: falta WebPage`,
  );
  if (path.startsWith('/productos/') && path !== '/productos/') {
    const page = nodes.find((node) => node['@type'] === 'ItemPage');
    assert.equal(page?.mainEntity?.['@type'], 'Product');
    assert.ok(
      nodes.some(
        (node) =>
          node['@type'] === 'BreadcrumbList' &&
          node.itemListElement.length === 3,
      ),
    );
    const image = new URL(page.mainEntity.image);
    assert.equal(image.origin, origin);
    await stat(join(root, decodeURIComponent(image.pathname)));
    assert.match(html, /<meta property="og:image"/);
  }
}
const robots = await readFile(join(root, 'robots.txt'), 'utf8');
assert.ok(
  !robots.includes('Disallow: /'),
  'Permite rastreo del HTML para que Google pueda leer noindex.',
);
if (indexable) {
  assert.equal(indexable, indexablePaths.size);
  const sitemapFiles = files.filter((file) => /sitemap-\d+\.xml$/.test(file));
  assert.ok(sitemapFiles.length, 'Falta sitemap');
  const urls = [];
  for (const file of sitemapFiles)
    for (const match of (await readFile(file, 'utf8')).matchAll(
      /<loc>(.*?)<\/loc>/g,
    ))
      urls.push(match[1]);
  assert.deepEqual(
    new Set(urls),
    new Set([...indexablePaths].map((path) => canonicalUrl(path, origin))),
  );
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap-index.xml`));
  assert.ok(
    !(await readFile(join(root, '_headers'), 'utf8')).includes(
      'X-Robots-Tag: noindex',
    ),
  );
} else {
  assert.ok(
    !robots.includes('Sitemap:'),
    'No anuncies un sitemap inexistente en revisión.',
  );
}
console.log(
  `SEO estructural correcto: ${pages} páginas, ${indexable} indexables en esta compilación; metadatos únicos, canonicals, JSON-LD y sitemap comprobados.`,
);
if (!indexable)
  console.log(
    'Publicación pendiente: configura PUBLIC_SITE_URL con el origen HTTPS final.',
  );
