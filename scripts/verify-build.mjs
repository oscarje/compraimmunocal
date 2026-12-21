import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';
try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const root = resolve('dist');
const required = [
  '/',
  '/productos/',
  '/productos/immunocal-original/',
  '/productos/immunocal-platinum/',
  '/productos/immunocal-optimizer/',
  '/productos/immunocal-sport/',
  '/ciencia/',
  '/oportunidad-de-negocio/',
];
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const lists = await Promise.all(
    entries.map((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
    ),
  );
  return lists.flat();
}
const files = await walk(root);
const pages = [];
const redirectPages = [];
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) redirectPages.push(file);
  else pages.push(file);
}
const headers = await readFile(join(root, '_headers'), 'utf8');
const titles = new Set();
const descriptions = new Set();
for (const route of required) await stat(join(root, route, 'index.html'));
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  assert.doesNotMatch(html, /<iframe\b|WhatsApp pendiente de habilitación/);
  for (const [, code] of html.matchAll(
    /<script type="module">([\s\S]*?)<\/script>/g,
  ))
    assert.ok(
      headers.includes(createHash('sha256').update(code).digest('base64')),
      file,
    );
  let level = 0;
  for (const [, heading] of html.matchAll(/<h([1-6])\b/g)) {
    assert.ok(Number(heading) <= level + 1, `${file}: h${level} → h${heading}`);
    level = Number(heading);
  }
  for (const [tag, href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"[^>]*>/g)) {
    if (href.startsWith('#') && href.length > 1)
      assert.ok(html.includes(`id="${href.slice(1)}"`), href);
    if (href.startsWith('/') || href.startsWith('#')) continue;
    const url = new URL(href);
    assert.equal(url.protocol, 'https:', href);
    assert.ok(!url.username && !url.password);
    if (tag.includes('target="_blank"')) assert.match(tag, /noopener/);
    if (url.hostname === 'wa.me') {
      assert.equal(url.pathname, '/51943205979');
      assert.deepEqual([...url.searchParams.keys()], ['text']);
      assert.ok(url.searchParams.get('text').trim());
    }
  }
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(
    /<meta\s+name="description"\s+content="([^"]+)"/,
  )?.[1];
  assert.ok(title, `${file}: missing title`);
  assert.ok(description, `${file}: missing description`);
  assert.ok(!titles.has(title), `Repeated title: ${title}`);
  titles.add(title);
  assert.ok(
    !descriptions.has(description),
    `Repeated description: ${description}`,
  );
  descriptions.add(description);
  assert.match(html, /<html[^>]+lang="es-PE"/);
  assert.match(html, /<link[^>]+rel="canonical"/);
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${file}: h1 count`,
  );
  for (const match of html.matchAll(
    /<(?:a|img|script|link)\b[^>]*\b(?:href|src)="(\/[^"#?]*)[^"\s]*"/g,
  )) {
    const target = match[1];
    if (target.startsWith('//')) continue;
    const local = join(root, decodeURIComponent(target));
    let exists = false;
    try {
      exists = (await stat(local)).isFile();
      if (!exists) exists = (await stat(join(local, 'index.html'))).isFile();
    } catch {
      /* Report below. */
    }
    assert.ok(exists, `Broken internal resource ${target} in ${file}`);
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g))
    assert.match(image[0], /\salt(?:=|\s|>)/, `${file}: image without alt`);
  if (headers.includes('X-Robots-Tag: noindex') || file.endsWith('404.html'))
    assert.match(html, /noindex, (?:follow|nofollow)/);
  else assert.match(html, /content="index, follow, max-image-preview:large"/);
  if (process.env.PUBLIC_OFFICIAL_STORE_ENABLED !== 'true')
    assert.doesNotMatch(html, /data-event="official_store_click"/);
}
assert.ok(
  files.some((p) => p.endsWith('404.html')),
  '404 exists',
);
console.log(
  `Validated ${pages.length} static HTML pages: routes, unique SEO, headings, internal resources, image alt and authorization defaults.`,
);

const home = await readFile(join(root, 'index.html'), 'utf8');
assert.doesNotMatch(
  home,
  /Desarrollo ·|immunocal-[a-z]+\.[^" ]+\.svg/,
  'No development markers or fabricated packaging in production home',
);
// Educational cell illustrations are allowed; product packaging must remain authentic.
for (const imageTag of home.match(/<img\b[^>]*>/g) || []) {
  const alt = /\balt="([^"]*)"/.exec(imageTag)?.[1] || '';
  if (/caja|envase|empaque|sobres/i.test(alt)) {
    assert.doesNotMatch(
      alt,
      /ilustración conceptual/i,
      'Product packaging must use authentic imagery',
    );
  }
}
assert.doesNotMatch(
  home,
  /data-product-finder|MIRA MÁS ALLÁ DEL NOMBRE|TU CONSULTOR INDEPENDIENTE/,
  'Removed homepage sections stay absent',
);
assert.equal((home.match(/data-finder-choice=/g) || []).length, 0);
console.log(
  'Homepage: removed sections absent; no fabricated packaging or development markers.',
);

assert.equal(
  (home.match(/data-hero-slide(?:\s|>)/g) || []).length,
  8,
  'Eight restored product slides',
);
assert.equal(
  (home.match(/data-hero-go=/g) || []).length,
  8,
  'Eight carousel indicators',
);
assert.match(
  home,
  /data-product-carousel/,
  'Original product listing restored',
);
for (const slug of [
  'immunocal-original',
  'immunocal-platinum',
  'immunocal-sport',
]) {
  assert.ok(
    home.includes(`/productos/${slug}/`),
    `Featured product ${slug} is reachable`,
  );
}
for (const file of pages.filter((p) =>
  /\/productos\/[^/]+\/index.html$/.test(p),
)) {
  const html = await readFile(file, 'utf8');
  const showFormula = !/immunocal-(?:platinum|omega-gen-v)\/index.html$/.test(
    file,
  );
  if (showFormula)
    assert.match(
      html,
      /id="ingredientes"/,
      `${file}: visible composition section`,
    );
  else
    assert.doesNotMatch(
      html,
      /class="pd-information"|id="ingredientes"|href="#(?:ingredientes|preparacion)"/,
      `${file}: requested formula section and its links removed`,
    );
  const hasPreparation =
    showFormula &&
    !/immunocal-(?:omega-gen-v|probio-3)\/index.html$/.test(file);
  if (hasPreparation)
    assert.match(html, /id="preparacion"/, `${file}: preparation section`);
  else
    assert.doesNotMatch(
      html,
      /id="preparacion"|Consulta la porción|Uso y conservación/,
      `${file}: unsupported usage omitted`,
    );
  assert.match(
    html,
    /data-product-detail/,
    `${file}: commercial product layout`,
  );
  assert.match(
    html,
    /data-product-theme="[a-z]+"/,
    `${file}: individual art direction`,
  );
  assert.match(
    html,
    /id="experiencia"/,
    `${file}: product-specific editorial story`,
  );
  const slug = file.match(/\/productos\/([^/]+)\/index.html$/)[1];
  const presentations = {
    'immunocal-original': ['30 sobres', '10 g'],
    'immunocal-platinum': ['30 sobres', '12,5 g'],
    'immunocal-sport': ['30 sobres', '12,575 g'],
    'immunocal-optimizer': ['30 sobres', '6 g'],
    'immunocal-performance': ['30 sobres', '5,2 g'],
    'immunocal-omega-gen-v': ['120 cápsulas'],
    'immunocal-probio-3': ['30 cápsulas'],
    'immunotec-cafe': ['30 sobres', '3 g'],
  };
  const pack = html.match(/<dl class="pd-pack">([\s\S]*?)<\/dl>/)?.[1] || '';
  for (const value of presentations[slug])
    assert.ok(
      pack.includes(value),
      `${file}: owner-entered presentation ${value}`,
    );
  assert.equal(
    (html.match(/data-pd-accordion(?:\s|>)/g) || []).length,
    0,
    `${file}: composition and preparation remain visible without accordions`,
  );
  assert.ok(
    (html.match(/data-gallery-go=/g) || []).length >= 1,
    `${file}: interactive product gallery`,
  );
  assert.doesNotMatch(
    html,
    /--view-zoom|--view-origin|ampliación de .*fotografía original/,
    `${file}: no cropped duplicates in the product gallery`,
  );
  assert.doesNotMatch(
    html,
    /"@type":"(?:Offer|Review|AggregateRating)"|Comprar ahora|Añadir al carrito/,
    `${file}: consultation only`,
  );
  assert.match(html, /href="https:\/\/wa\.me\/51943205979\?/);
  assert.match(
    html,
    /data-source-section="product_hero"/,
    `${file}: contextual consultation CTA`,
  );
}
console.log(
  'Current design: restored carousel, Original/Platinum/Sport featured, visible ingredients, consultation-only product pages.',
);
