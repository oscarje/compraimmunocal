import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, stat } from 'node:fs/promises';
import { productCreative } from '../src/data/productCreative.ts';

test('every product has original art and related products that resolve to real routes', async () => {
  const slugs = (
    await readdir(new URL('../src/content/products/', import.meta.url))
  ).map((file) => file.replace(/\.json$/, ''));
  assert.deepEqual(Object.keys(productCreative).sort(), slugs.sort());
  assert.equal(
    new Set(Object.values(productCreative).map((item) => item.image)).size,
    slugs.length,
  );
  for (const [slug, creative] of Object.entries(productCreative)) {
    assert.equal(new Set(creative.related).size, 4);
    for (const related of creative.related) {
      assert.ok(
        slugs.includes(related),
        `${slug}: broken related route ${related}`,
      );
      assert.notEqual(related, slug);
    }
    const image = await stat(
      new URL(
        `../src/assets/product-editorial/${creative.editorialImage || creative.image}.webp`,
        import.meta.url,
      ),
    );
    assert.ok(image.size < 400_000, `${slug}: editorial image exceeds 400 kB`);
    // These galleries show full scenes without a separate pack background.
    if (['immunocal-original', 'immunocal-platinum'].includes(slug)) continue;
    const campaign = await stat(
      new URL(
        `../src/assets/product-campaign/${creative.image}-v2.webp`,
        import.meta.url,
      ),
    );
    assert.ok(
      campaign.size < 180_000,
      `${slug}: above-the-fold backdrop exceeds 180 kB`,
    );
  }
});

const luminance = (hex: string) => {
  assert.match(hex, /^#[\da-f]{6}$/i);
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return channel(1) * 0.2126 + channel(3) * 0.7152 + channel(5) * 0.0722;
};
const contrast = (a: string, b: string) => {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};
test('product-specific colors keep purchase buttons and story text readable', () => {
  for (const [slug, c] of Object.entries(productCreative)) {
    for (const [text, surface] of [
      [c.accent, '#ffffff'],
      [c.ink, c.surface],
      [c.muted, c.surface],
      [c.storyInk, c.storyBg],
      [c.storyMuted, c.storyBg],
    ] as const) {
      assert.ok(
        contrast(text, surface) >= 4.5,
        `${slug}: insufficient contrast ${text} on ${surface}`,
      );
    }
  }
});
