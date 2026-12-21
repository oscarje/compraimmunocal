import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
const base = new URL('../src/content/', import.meta.url);
test('all product research references resolve to actual library entries', async () => {
  const products = await readdir(new URL('products/', base));
  const studies = new Set(
    (await readdir(new URL('studies/', base))).map((f) =>
      f.replace(/\.json$/, ''),
    ),
  );
  assert.equal(products.length, 8);
  for (const file of products) {
    const p = JSON.parse(
      await readFile(new URL('products/' + file, base), 'utf8'),
    );
    assert.ok(p.description.length > 40);
    assert.ok(p.faqs.length >= 2);
    assert.equal(p.status, 'parcial');
    for (const id of p.studies)
      assert.ok(studies.has(id), `${file}: missing ${id}`);
    assert.ok(
      p.sources.every(
        (s: { url: string }) => new URL(s.url).protocol === 'https:',
      ),
    );
  }
});
test('claim verification never silently becomes commercial authorization', async () => {
  const claims = JSON.parse(
    await readFile(
      new URL('../docs/research/claims.json', import.meta.url),
      'utf8',
    ),
  );
  assert.ok(claims.length >= 10);
  const ids = new Set();
  for (const claim of claims) {
    assert.ok(!ids.has(claim.id));
    ids.add(claim.id);
    assert.equal(claim.public_content_authorized, false);
    assert.equal(claim.advertising_authorized, false);
    assert.ok(claim.restrictions);
    assert.ok(claim.original_source);
    assert.ok(claim.consulted_at);
  }
});
