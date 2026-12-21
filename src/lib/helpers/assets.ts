import type { ImageMetadata } from 'astro';
// User-provided resources. Their presence does not certify local labeling or licensing.
const approved = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/approved/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);
const products = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/products/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);
const backgrounds = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/backgrounds/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);
const aliases: Record<string, string> = {
  'immunotec-cafe': 'immunocal-cafe',
  'immunocal-original': 'immunocal-azul',
  'immunocal-platinum': 'immunocal-plateado',
};
function find(files: Record<string, { default: ImageMetadata }>, key: string) {
  return Object.entries(files).find(
    ([path]) =>
      path
        .split('/')
        .pop()
        ?.replace(/\.[^.]+$/, '') === key,
  )?.[1].default;
}
export function approvedImage(key: string): ImageMetadata | undefined {
  return find(approved, key) || find(products, aliases[key] || key);
}
export function heroBackgroundImage(key: string): ImageMetadata | undefined {
  return find(backgrounds, key);
}
