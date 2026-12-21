import { getImage } from 'astro:assets';
import { approvedImage, heroBackgroundImage } from './assets';
export const heroSizes =
  '(min-width: 1440px) 720px, (min-width: 761px) 52vw, calc(100vw - 40px)';
export async function resolveHeroAsset(key?: string) {
  const source = key ? approvedImage(key) : undefined;
  if (!source) return undefined;
  return getImage({
    src: source,
    width: Math.min(1200, source.width),
    widths: [400, 640, 900, 1200].filter((width) => width <= source.width),
    format: 'webp',
    quality: 80,
  });
}

export async function resolveHeroBackground(key?: string) {
  const source = key ? heroBackgroundImage(key) : undefined;
  if (!source) return undefined;
  const width = Math.min(1920, source.width);
  return getImage({
    src: source,
    width,
    widths: [...new Set([640, 1280, width])].filter((w) => w <= width),
    format: 'webp',
    quality: 80,
  });
}
