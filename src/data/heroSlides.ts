
import type { HeroSlide } from '../types/hero';

// Carrusel de Inicio.

export const heroSlides: readonly [HeroSlide, ...HeroSlide[]] = [
  {
    id: 'immunocal-original',
    eyebrow: 'BIENESTAR · PROTECCIÓN CELULAR',
    title: 'Immunocal',
    subtitle: 'Tu bienestar empieza en cada célula',
    description:
      'Tu cuerpo cuenta con un sistema natural que ayuda a proteger tus células del desgaste diario. Immunocal aporta nutrientes que favorecen la producción de glutatión, un antioxidante que forma parte de esa protección y contribuye a tu bienestar.',
    productId: 'immunocal-original',
    productName: 'Immunocal',
    image: {
      desktop: 'immunocal-original',
      alt: 'Presentación de Immunocal®.',
    },
    backgroundImage: 'immunocal-azul',
    theme: {
      background: '#f7f8f5',
      accent: '#123b5d',
      text: '#173a52',
    },
    primary: {
      label: 'Descubre sus beneficios',
      href: '/productos/immunocal-original/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-platinum',
    eyebrow: 'MUSCULOS · HUESOS · ENVEJECIMIENTO SALUDABLE',
    title: 'Immunocal Platinum',
    subtitle: 'Los años pasan, pero las ganas de sentirte bien, no',
    description:
      'Con el paso de los años, cuidar tus músculos y huesos cobra mayor importancia, por eso Platinum combina nutrición especializada con ingredientes adicionales para acompañar una vida saludable.',
    productId: 'immunocal-platinum',
    productName: 'Immunocal Platinum',
    image: {
      desktop: 'immunocal-platinum',
      alt: 'Presentación de Immunocal Platinum®.',
    },
    backgroundImage: 'immunocal-plateado',
    theme: {
      background: '#f7f8f5',
      accent: '#47535b',
      text: '#24323c',
    },
    primary: {
      label: 'Descubre Platinum',
      href: '/productos/immunocal-platinum/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-sport',
    eyebrow: 'DEPORTE · MÚSCULOS · RECUPERACIÓN',
    title: 'Immunocal Sport',
    subtitle: 'Tu entrenamiento termina, tu recuperación continúa',
    description:
      'Entrenar es solo una parte del camino, por eso complementalo con Sport que combina proteína de suero con nutrientes seleccionados para acompañar la función muscular, el rendimiento físico y la recuperación después del ejercicio.',
    productId: 'immunocal-sport',
    productName: 'Immunocal Sport',
    image: {
      desktop: 'immunocal-sport',
      alt: 'Presentación de Immunocal Sport™.',
    },
    backgroundImage: 'immunocal-sport',
    theme: {
      background: '#15171b',
      accent: '#b51f2c',
      text: '#ffffff',
    },
    primary: {
      label: 'Descubre Sport',
      href: '/productos/immunocal-sport/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-optimizer',
    eyebrow: 'NUTRICIÓN VEGETAL · ANTIOXIDANTES',
    title: 'Immunocal Optimizer',
    subtitle: 'Dale más variedad a tu bienestar',
    description:
      'No siempre es fácil mantener una alimentación variada, por eso Optimizer reúne ingredientes de más de 50 frutas y vegetales para complementar tu nutrición con compuestos antioxidantes de origen vegetal.',
    productId: 'immunocal-optimizer',
    productName: 'Immunocal Optimizer®',
    image: {
      desktop: 'immunocal-optimizer',
      alt: 'Presentación de Immunocal Optimizer®.',
    },
    backgroundImage: 'immunocal-optimizer',
    theme: {
      background: '#f7f8f5',
      accent: '#286542',
      text: '#173a35',
    },
    primary: {
      label: 'Descubre Optimizer',
      href: '/productos/immunocal-optimizer/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-performance',
    eyebrow: 'ENERGÍA · CONCENTRACIÓN · VITALIDAD',
    title: 'Immunocal Optimizer Performance',
    subtitle: 'Que el cansancio no marque tu ritmo',
    description:
      '¿Tienes una jornada exigente? Performance combina cafeína de origen vegetal para favorecer el estado de alerta con vitaminas C y B12, que contribuyen a reducir el cansancio y la fatiga.',
    productId: 'immunocal-performance',
    productName: 'Immunocal Optimizer Performance®',
    image: {
      desktop: 'immunocal-performance',
      alt: 'Presentación de Optimizer Performance®.',
    },
    backgroundImage: 'immunocal-performance',
    theme: {
      background: '#f7f8f5',
      accent: '#a44613',
      text: '#493326',
    },
    primary: {
      label: 'Descubre Performance',
      href: '/productos/immunocal-performance/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-omega-gen-v',
    eyebrow: 'CORAZÓN · CEREBRO · BIENESTAR',
    title: 'Omega Gen V',
    subtitle: 'Cuida hoy lo que te acompaña toda la vida',
    description:
      'Tu corazón y tu cerebro merecen atención todos los días, por eso Omega Gen V combina omega-3 con otros nutrientes y antioxidantes para complementar una alimentación orientada al bienestar cardiovascular y cerebral.',
    productId: 'immunocal-omega-gen-v',
    productName: 'Omega Gen V®',
    image: {
      desktop: 'immunocal-omega-gen-v',
      alt: 'Presentación de Omega Gen V®.',
    },
    backgroundImage: 'immunocal-omega-gen-v',
    theme: {
      background: '#f7f8f5',
      accent: '#a74c19',
      text: '#493326',
    },
    primary: {
      label: 'Descubre Omega Gen V',
      href: '/productos/immunocal-omega-gen-v/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunocal-probio-3',
    eyebrow: 'DIGESTIÓN · EQUILIBRIO INTESTINAL',
    title: 'Probio 3+',
    subtitle: 'Tu intestino también merece cuidados',
    description:
      'En tu intestino viven bacterias beneficiosas que cumplen funciones importantes, por eso Probio 3+ combina probióticos, prebióticos y antioxidantes para acompañar el equilibrio intestinal.',
    productId: 'immunocal-probio-3',
    productName: 'Probio 3+',
    image: {
      desktop: 'immunocal-probio-3',
      alt: 'Presentación de Probio 3+.',
    },
    backgroundImage: 'immunocal-probio-3',
    theme: {
      background: '#f7f8f5',
      accent: '#a52655',
      text: '#452538',
    },
    primary: {
      label: 'Descubre Probio 3+',
      href: '/productos/immunocal-probio-3/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
  {
    id: 'immunotec-cafe',
    eyebrow: 'NUTRICIÓN · SABOR',
    title: 'Immunotec Café',
    subtitle: 'Tu café favorito, con algo más que sabor',
    description:
      'Disfruta el café de una manera diferente, con una combinación de café soluble, fibra prebiótica y vitamina C para darle un toque especial a tu pausa diaria, ya sea caliente o fría.',
    productId: 'immunotec-cafe',
    productName: 'Immunotec Café',
    image: {
      desktop: 'immunotec-cafe',
      alt: 'Presentación de Immunotec Café.',
    },
    backgroundImage: 'immunocal-cafe',
    theme: {
      background: '#f5eee5',
      accent: '#6e3824',
      text: '#3c291f',
    },
    primary: {
      label: 'Descubre Immunotec Café',
      href: '/productos/immunotec-cafe/',
    },
    secondary: {
      label: 'Consultar por WhatsApp',
    },
  },
];
