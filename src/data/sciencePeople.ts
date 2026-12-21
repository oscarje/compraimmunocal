import type { ImageMetadata } from 'astro';
import gustavo from '../assets/scientists/gustavo-bounous.webp';
import patricia from '../assets/scientists/patricia-kongshavn.webp';
import wulf from '../assets/scientists/wulf-droge.webp';
import jimmy from '../assets/scientists/jimmy-gutman.webp';
import hugo from '../assets/scientists/hugo-palafox-retrato.webp';
import daniel from '../assets/scientists/daniel-linseman.webp';

export type ScientistCategory =
  'pioneer' | 'historical' | 'researcher' | 'advisor';
export interface ScientistPhoto {
  asset: ImageMetadata;
  alt: string;
  source: string;
  position: string;
}
export interface Scientist {
  id: string;
  name: string;
  role: string;
  biography: string;
  category: ScientistCategory;
  categoryLabel: string;
  image: ScientistPhoto | null;
  initials: string;
  source: { label: string; url: string };
}
export const scientificBook =
  'https://cdn.immunotec.com/docs/SP/Immunocal-Published-Studies-SP.pdf';
export const scienceBoard = 'https://www.immunotec.com/studies-and-standards';
export const pioneers: readonly Scientist[] = [
  {
    id: 'gustavo-bounous',
    name: 'Dr. Gustavo Bounous',
    role: 'Descubridor de Immunocal',
    biography:
      'Su investigación sobre las proteínas del suero de leche sentó las bases para el desarrollo de Immunocal y su relación con el glutatión.',
    category: 'pioneer',
    categoryLabel: 'Los pioneros',
    initials: 'GB',
    image: {
      asset: gustavo,
      alt: 'Retrato del Dr. Gustavo Bounous, con bata blanca, camisa azul y corbata.',
      source: `${scientificBook}#page=4`,
      position: '50% 30%',
    },
    source: {
      label: 'Conocer su investigación',
      url: `${scientificBook}#page=3`,
    },
  },
  {
    id: 'patricia-kongshavn',
    name: 'Dra. Patricia Kongshavn',
    role: 'Codescubridora de Immunocal',
    biography:
      'Especialista en inmunología que trabajó junto al Dr. Bounous para comprender cómo determinadas proteínas influyen en la respuesta inmunitaria.',
    category: 'pioneer',
    categoryLabel: 'Los pioneros',
    initials: 'PK',
    image: {
      asset: patricia,
      alt: 'Retrato de la Dra. Patricia Kongshavn, con blusa blanca y collar de perlas.',
      source: `${scientificBook}#page=4`,
      position: '50% 30%',
    },
    source: {
      label: 'Conocer su legado',
      url: 'https://www.immunotec.com/es-DO/blog/patricia-kongshavn-tribute',
    },
  },
];
export const scientificContributors: readonly Scientist[] = [
  {
    id: 'wulf-droge',
    name: 'Dr. Wulf Dröge',
    role: 'Investigador de Immunocal Platinum',
    biography:
      'Sus estudios sobre el glutatión y la respuesta inmunitaria contribuyeron al desarrollo de Immunocal Platinum.',
    category: 'historical',
    categoryLabel: 'Legado científico',
    initials: 'WD',
    image: {
      asset: wulf,
      alt: 'Retrato histórico del Dr. Wulf Dröge, con chaqueta marrón y corbata.',
      source: `${scientificBook}#page=4`,
      position: '50% 30%',
    },
    source: { label: 'Explorar su aporte', url: `${scientificBook}#page=4` },
  },
  {
    id: 'jimmy-gutman',
    name: 'Dr. Jimmy Gutman',
    role: 'Médico y asesor científico',
    biography:
      'Ha dedicado parte de su trayectoria a estudiar y divulgar el papel del glutatión en el organismo.',
    category: 'advisor',
    categoryLabel: 'Asesoría científica',
    initials: 'JG',
    image: {
      asset: jimmy,
      alt: 'Retrato del Dr. Jimmy Gutman, con gafas, traje oscuro y corbata azul.',
      source: `${scientificBook}#page=5`,
      position: '50% 25%',
    },
    source: { label: 'Conocer su trayectoria', url: scienceBoard },
  },
  {
    id: 'daniel-linseman',
    name: 'Dr. Daniel Linseman',
    role: 'Investigador y profesor universitario',
    biography:
      'Profesor de la Universidad de Denver que ha investigado antioxidantes y los efectos de Immunocal en modelos experimentales.',
    category: 'researcher',
    categoryLabel: 'Investigación universitaria',
    initials: 'DL',
    image: {
      asset: daniel,
      alt: 'Retrato del Dr. Daniel Linseman, con camisa azul.',
      source: 'https://www.du.edu/news/faculty-and-staff-grants-july-2020',
      position: '50% 25%',
    },
    source: {
      label: 'Ver perfil universitario',
      url: 'https://science.du.edu/about/faculty-directory/daniel-linseman',
    },
  },
  {
    id: 'hugo-palafox',
    name: 'Dr. Hugo Palafox',
    role: 'Especialista en ciencia de los alimentos',
    biography:
      'Experto en nutrición e investigación alimentaria que forma parte del consejo asesor científico de Immunotec.',
    category: 'advisor',
    categoryLabel: 'Asesoría científica',
    initials: 'HP',
    image: {
      asset: hugo,
      alt: 'Retrato del Dr. Hugo Palafox, con camisa blanca de Immunotec.',
      source:
        'https://cdn.immunotec.com/docs/SP/CA/prod-factsheet-K21Plus-CA-SP.pdf#page=2',
      position: '50% 20%',
    },
    source: { label: 'Conocer su trayectoria', url: scienceBoard },
  },
];
