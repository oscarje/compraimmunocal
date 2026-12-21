import { Buffer } from 'node:buffer';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(join(dir, entry.name))
          : join(dir, entry.name),
      ),
    )
  ).flat();
}
const files = await walk('dist');
const sizes = await Promise.all(
  files.map(async (file) => ({
    file: relative('dist', file),
    bytes: (await stat(file)).size,
  })),
);
const pages = [];
for (const file of files.filter((file) => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue;
  // Include deferred and responsive URLs: they must also exist before interaction.
  for (const match of html.matchAll(
    /\b(?:src|srcset|data-gallery-src|data-gallery-srcset|data-hero-src|data-hero-srcset)="([^"]+)"/g,
  )) {
    for (const candidate of match[1].split(',')) {
      const url = candidate.trim().split(/\s+/)[0];
      if (!url?.startsWith('/') || url.startsWith('//')) continue;
      await stat(join('dist', decodeURIComponent(url.split(/[?#]/)[0])));
    }
  }
  pages.push({
    route: relative('dist', file).replace(/index.html$/, ''),
    htmlBytes: Buffer.byteLength(html),
    images: [...html.matchAll(/<img\b/g)].length,
  });
}
for (const line of (await readFile('public/_redirects', 'utf8'))
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)) {
  const [from, to, status] = line.split(/\s+/);
  if (status !== '301' || from === to)
    throw new Error(`Invalid redirect: ${line}`);
  await stat(join('dist', to, 'index.html'));
}
const summary = {
  totalBytes: sizes.reduce((sum, item) => sum + item.bytes, 0),
  files: sizes.length,
  pages,
  largestFiles: sizes.sort((a, b) => b.bytes - a.bytes).slice(0, 10),
};
console.log(JSON.stringify(summary, null, 2));
