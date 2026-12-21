import type { ImageMetadata } from 'astro';
import originalLabel from '../assets/product-gallery/original-etiqueta.webp';
import platinumLabel from '../assets/product-gallery/platinum-etiqueta-v2.webp';
import sportLabel from '../assets/product-gallery/sport-etiqueta-v2.webp';
import omegaLabel from '../assets/product-gallery/omega-etiqueta-v2.webp';
import optimizerLabel from '../assets/product-gallery/optimizer-etiqueta-v2.webp';
import probioLabel from '../assets/product-gallery/probio-etiqueta-v2.webp';
import cafeLabel from '../assets/product-gallery/cafe-etiqueta.webp';

import originalScene from '../assets/product-gallery/original-ambiente-v3.webp';
import originalGraphic from '../assets/product-gallery/original-beneficios-es.webp';
import platinumScene from '../assets/product-gallery/platinum-ambiente-v2.webp';
import platinumGraphic from '../assets/product-gallery/platinum-beneficios-es.webp';
import sportScene from '../assets/product-gallery/sport-ambiente-v3.webp';
import sportGraphic from '../assets/product-gallery/sport-beneficios-es.webp';
import optimizerScene from '../assets/product-gallery/optimizer-ambiente-v3.webp';
import omegaBenefits from '../assets/product-gallery/omega-beneficios-v2.webp';
import probioBenefits from '../assets/product-gallery/probio-beneficios-v2.webp';
import cafeScene from '../assets/product-gallery/cafe-ambiente-v2.webp';
import performanceScene from '../assets/product-gallery/performance-ambiente.webp';

export interface ProductPhoto {
  source: ImageMetadata;
  label: string;
  alt: string;
  sourceUrl?: string;
  market?: string;
  generated?: boolean;
  scene?: boolean;
}
const nutrition = (
  source: ImageMetadata,
  alt: string,
  sourceUrl?: string,
): ProductPhoto => ({ source, label: 'Datos nutricionales', alt, sourceUrl });
// Packaging artwork and nutritional tables retain their original figures.
// Product scenes and annotated product images are retained at the owner’s explicit request.
export const additionalProductPhotos: Record<string, ProductPhoto[]> = {
  'immunocal-original': [
    nutrition(
      originalLabel,
      'Información nutricional de Immunocal Original, presentación de referencia de EE. UU.: sobre de 10 g y 30 porciones.',
      'https://cdn.immunotec.com/docs/dev-test/IMMUNOCAL_Factsheet-US-ESP_v5.pdf',
    ),
  ],
  'immunocal-platinum': [
    nutrition(
      platinumLabel,
      'Información nutricional de Immunocal Platinum aportada por el usuario: sobre de 12,5 g y 30 porciones.',
    ),
  ],
  'immunocal-sport': [
    nutrition(
      sportLabel,
      'Información nutricional de Immunocal Sport aportada por el usuario: sobre de 12,575 g y 30 porciones.',
    ),
  ],
  'immunocal-optimizer': [
    nutrition(
      optimizerLabel,
      'Información nutricional de Immunocal Optimizer aportada por el usuario: sobre de 6 g y 30 porciones.',
    ),
  ],
  'immunocal-omega-gen-v': [
    nutrition(
      omegaLabel,
      'Información nutricional de Omega Gen V aportada por el usuario: porción de tres cápsulas y 40 porciones por envase.',
    ),
  ],
  'immunocal-probio-3': [
    nutrition(
      probioLabel,
      'Información nutricional e ingredientes de Probio 3+ aportados por el usuario: porción de una cápsula y 30 porciones.',
    ),
  ],
  'immunotec-cafe': [
    nutrition(
      cafeLabel,
      'Información nutricional e ingredientes de Immunotec Café aportados por el usuario: sobre de 3 g y 30 porciones.',
    ),
  ],
};

const visual = (
  source: ImageMetadata,
  label: string,
  alt: string,
): ProductPhoto => ({ source, label, alt, scene: true, generated: true });
const restored: Record<string, ProductPhoto[]> = {
  'immunocal-original': [
    visual(
      originalScene,
      'Fotografía de ambiente',
      'Escena creada con IA: caja y sobres de Immunocal Original con un vaso mezclador en una cocina.',
    ),
    visual(
      originalGraphic,
      'Información de Original',
      'Imagen de Immunocal Original con el sobre y las descripciones del producto aportadas por el usuario.',
    ),
  ],
  'immunocal-platinum': [
    visual(
      platinumScene,
      'Fotografía de ambiente',
      'Escena creada con IA: caja y sobre de Immunocal Platinum junto a un vaso mezclador.',
    ),
    visual(
      platinumGraphic,
      'Información de Platinum',
      'Imagen de Immunocal Platinum con el sobre y las descripciones de su fórmula.',
    ),
  ],
  'immunocal-sport': [
    visual(
      sportScene,
      'Fotografía de ambiente',
      'Escena creada con IA: caja y sobre de Immunocal Sport junto a una botella y dos deportistas en un gimnasio.',
    ),
    visual(
      sportGraphic,
      'Información de Sport',
      'Imagen de Immunocal Sport con el corredor y las descripciones del producto.',
    ),
  ],
  'immunocal-optimizer': [
    visual(
      optimizerScene,
      'Fotografía de ambiente',
      'Escena creada con IA: caja y sobre de Immunocal Optimizer en una cocina.',
    ),
  ],
};
for (const [id, photos] of Object.entries(restored))
  additionalProductPhotos[id] = [
    ...photos,
    ...(additionalProductPhotos[id] || []),
  ];
export const primaryProductPhotos: Record<string, ProductPhoto> = {
  'immunocal-omega-gen-v': visual(
    omegaBenefits,
    'Fórmula y beneficios de Omega Gen V',
    'Imagen aportada de Omega Gen V: frasco con sus descripciones sobre omega-3, CoQ10, antioxidantes y absorción de nutrientes.',
  ),
  'immunocal-probio-3': visual(
    probioBenefits,
    'Fórmula y beneficios de Probio 3+',
    'Imagen aportada de Probio 3+: frasco con sus descripciones sobre microbiota, bienestar digestivo, vitamina C y apoyo antioxidante.',
  ),
  'immunotec-cafe': visual(
    cafeScene,
    'Tu momento con Immunotec Café',
    'Escena creada con IA: caja y sobre de Immunotec Café junto a una taza de café con dos adultos en una cafetería.',
  ),
  'immunocal-performance': visual(
    performanceScene,
    'Optimizer Performance en tu día',
    'Escena creada con IA: caja naranja y sobre de Optimizer Performance con dos adultos conversando.',
  ),
};
