export interface ProductCreative {
  theme: string;
  eyebrow: string;
  tagline: string;
  accent: string;
  surface: string;
  ink: string;
  muted: string;
  storyBg: string;
  storyInk: string;
  storyMuted: string;
  image: string;
  editorialImage?: string;
  imageAlt: string;
  label: string;
  title: string;
  body: string;
  points: [string, string][];
  formulaTitle: string;
  formulaBody: string;
  related: string[];
}

// Art direction and editorial narrative. Quantities and weights remain in productCommerce.
export const productCreative: Record<string, ProductCreative> = {
  'immunocal-original': {
    theme: 'original',
    eyebrow: 'Suero sin desnaturalizar',
    tagline: 'La proteína de suero que tu cuerpo utiliza para producir glutatión',
    accent: '#174c9b',
    surface: '#eaf1f8',
    ink: '#172e49',
    muted: '#4c647d',
    storyBg: '#143d70',
    storyInk: '#ffffff',
    storyMuted: '#d1e0ef',
    image: 'original',
    editorialImage: 'original-preparacion-v2',
    imageAlt:
      'Preparación de Immunocal: una persona vierte el contenido de un sobre en un vaso mezclador.',
    label: 'BENEFICIOS DE IMMUNOCAL',
    title: 'Una proteína de suero,\nuna relación con el glutatión',
    body: 'Immunocal aporta proteína de suero con cisteína, un componente que tu organismo utiliza para producir glutatión, una molécula que participa en funciones importantes de las células.',
    points: [
      [
        'Apoyo a tus defensas naturales',
        'La cisteína de su proteína de suero es un aminoácido que tu organismo utiliza para producir glutatión, relacionado con el funcionamiento de las células inmunitarias.',
      ],
      [
        'Protección celular',
        'El glutatión forma parte de las defensas antioxidantes naturales de tu organismo y ayuda a proteger las células frente al estrés oxidativo.',
      ],
      [
        'Fortalece músculos y huesos',
        'Sus proteínas y aminoácidos esenciales contribuyen al fortalecimiento de los músculos y los huesos.',
      ],
    ],
    formulaTitle: 'El suero de Immunocal, explicado',
    formulaBody:
      'Para entender su fórmula, conviene conocer dos conceptos: proteína sin desnaturalizar y cisteína enlazada.',
    related: [
      'immunocal-platinum',
      'immunocal-optimizer',
      'immunocal-sport',
      'immunotec-cafe',
    ],
  },
  'immunocal-platinum': {
    theme: 'platinum',
    eyebrow: 'La versión ampliada de Immunocal azul',
    tagline: 'La base de Immunocal, junto con minerales y creatina',
    accent: '#455764',
    surface: '#eff0ed',
    ink: '#26343b',
    muted: '#5a666b',
    storyBg: '#e7e9e5',
    storyInk: '#26343b',
    storyMuted: '#50606a',
    image: 'platinum',
    editorialImage: 'platinum-familia-v2',
    imageAlt:
      'Familia reunida en una mesa con la caja, sobres y vasos de Immunocal Platinum.',
    label: 'LO QUE HACE DIFERENTE A PLATINUM',
    title: '¿Qué son CMP y RMF?',
    body: 'Immunocal Platinum conserva la proteína de suero de Immunocal Original y suma dos componentes propios, CMP y RMF, que incorporan péptidos, minerales y creatina a la fórmula.',
    points: [
      [
        'CMP: péptidos para la respuesta inmunitaria',
        'CMP son pequeños fragmentos de proteína relacionados con las señales que intervienen en la respuesta inmunitaria del organismo.',
      ],
      [
        'RMF: minerales y creatina',
        'RMF reúne minerales como calcio, magnesio y potasio, además de creatina, como parte de la fórmula de Platinum.',
      ],
      [
        '¿Qué cambia frente a Original?',
        'Original ofrece la base de proteína de suero rica en cisteína, mientras que Platinum conserva esa base y añade CMP y RMF para ampliar su composición.',
      ],
    ],
    formulaTitle: 'Qué aportan CMP y RMF a la fórmula',
    formulaBody:
      'Conoce la base de proteína de suero y los componentes que se suman en Platinum.',
    related: [
      'immunocal-original',
      'immunocal-optimizer',
      'immunocal-omega-gen-v',
      'immunocal-probio-3',
    ],
  },
  'immunocal-sport': {
    theme: 'sport',
    eyebrow: 'La fórmula deportiva de Immunocal',
    tagline: 'Proteína de suero y Nitro Boost para una rutina activa',
    accent: '#b51f2c',
    surface: '#eeefea',
    ink: '#1c2421',
    muted: '#54625b',
    storyBg: '#17221d',
    storyInk: '#f5f7ed',
    storyMuted: '#c8d2c6',
    image: 'sport',
    imageAlt:
      'Fotografía editorial: una corredora adulta entrenando en una pista al amanecer, con ropa sin marcas.',

    label: 'LO QUE HACE DIFERENTE A SPORT',
    title: 'Proteína de suero para acompañar\ntu vida activa',
    body: 'Immunocal Sport combina proteína de suero con Nitro Boost, una mezcla de citrulina y remolacha vinculada a la producción natural de óxido nítrico, que participa en la circulación sanguínea.',
    points: [
      [
        'Proteína para tus músculos',
        'Aporta aminoácidos esenciales que contribuyen al mantenimiento de la masa muscular, un aspecto de interés para quienes llevan una vida activa.',
      ],
      [
        'Apoyo a la circulación',
        'La citrulina y los compuestos de la remolacha participan en procesos relacionados con la producción de óxido nítrico, sustancia que ayuda a relajar los vasos sanguíneos.',
      ],
      [
        '¿Sport o Performance?',
        'Sport combina proteína de suero con Nitro Boost, mientras que Performance contiene cafeína, por lo que cada producto ofrece una composición distinta.',
      ],
    ],
    formulaTitle: 'Proteína de suero y Nitro Boost, componente por componente',
    formulaBody:
      'La fórmula combina la proteína de suero de Immunocal con los ingredientes de Nitro Boost.',
    related: [
      'immunocal-performance',
      'immunocal-original',
      'immunocal-platinum',
      'immunocal-optimizer',
    ],
  },
  'immunocal-optimizer': {
    theme: 'optimizer',
    eyebrow: 'Sulforafano de semilla de brócoli',
    tagline: 'Una mezcla vegetal con sulforafano de semilla de brócoli',
    accent: '#365d30',
    surface: '#eff2e4',
    ink: '#293c2a',
    muted: '#52654b',
    storyBg: '#e7edda',
    storyInk: '#293c2a',
    storyMuted: '#52654b',
    image: 'optimizer',
    imageAlt:
      'Fotografía editorial: brotes y semillas de brócoli sobre una superficie verde con luz natural.',
    label: 'LA SEMILLA TIENE SU PAPEL',
    title: 'Sulforafano de brócoli,\njunto con otros ingredientes vegetales',
    body: 'Optimizer obtiene sulforafano de la semilla de brócoli y lo combina con otros ingredientes vegetales, dentro de una propuesta vinculada a los mecanismos antioxidantes de las células.',
    points: [
      [
        'Más variedad vegetal',
        'La mezcla reúne fitonutrientes, compuestos que se encuentran naturalmente en frutas y verduras, entre ellos los polifenoles.',
      ],
      [
        'El selenio cumple otra función',
        'Este mineral participa en el funcionamiento de enzimas antioxidantes y complementa los ingredientes de origen vegetal de la fórmula.',
      ],
      [
        'La combinación con Immunocal',
        'Optimizer y la proteína de suero tienen composiciones diferentes, aunque pueden reunirse en una misma bebida fría al añadir Immunocal.',
      ],
    ],
    formulaTitle: 'Ingredientes vegetales y selenio en la fórmula',
    formulaBody: '',
    related: [
      'immunocal-original',
      'immunocal-platinum',
      'immunocal-performance',
      'immunocal-probio-3',
    ],
  },
  'immunocal-performance': {
    theme: 'performance',
    eyebrow: 'ENERGÍA PARA TU DÍA',
    tagline: 'Una bebida de sabor naranja para acompañar tu día',
    accent: '#a83e14',
    surface: '#fbede0',
    ink: '#542b1f',
    muted: '#795342',
    storyBg: '#b5411e',
    storyInk: '#fff9ef',
    storyMuted: '#ffe2cb',
    image: 'performance',
    imageAlt:
      'Fotografía editorial: una bebida de color naranja con hielo, hojas de té verde y una naranja en una composición de sabor.',
    label: 'LO QUE HACE DIFERENTE A PERFORMANCE',
    title: 'Una bebida refrescante\npara seguir tu ritmo',
    body: 'Optimizer Performance combina ingredientes de origen vegetal con vitaminas y minerales en una bebida fácil de preparar, ideal para quienes buscan una opción con cafeína para su rutina.',
    points: [
      [
        'Cafeína para mantenerte alerta',
        'Contiene cafeína procedente del guaraná, té verde y café verde, una sustancia estimulante que ayuda a mejorar temporalmente la atención y el estado de alerta.',
      ],
      [
        'Vitaminas para tu metabolismo',
        'Las vitaminas C y B12 contribuyen al metabolismo energético normal, ayudando a tu organismo a aprovechar la energía de los alimentos.',
      ],
      [
        'Práctico y refrescante',
        'Su presentación en sobres permite preparar una bebida de sabor naranja en cualquier momento, utilizando agua fría.',
      ],
    ],
    formulaTitle: 'Ingredientes para acompañar tu ritmo',
    formulaBody:
      'Optimizer Performance combina extractos vegetales, vitaminas y minerales en una bebida de sabor naranja, pensada para acompañarte en tus actividades diarias.',
    related: [
      'immunocal-sport',
      'immunocal-optimizer',
      'immunocal-original',
      'immunotec-cafe',
    ],
  },
  'immunocal-omega-gen-v': {
    theme: 'omega',
    eyebrow: 'UNA FÓRMULA PARA CUIDAR DE TI',
    tagline: 'Omega-3 acompañado de otros nutrientes',
    accent: '#21616a',
    surface: '#eaf2ef',
    ink: '#193e45',
    muted: '#4c6a6b',
    storyBg: '#173e46',
    storyInk: '#fff8e9',
    storyMuted: '#d2e2dd',
    image: 'omega',
    imageAlt:
      'Fotografía editorial: agua marina azul verdosa con reflejos ámbar sobre piedras de la costa.',
    label: 'LO QUE SE SUMA AL ACEITE DE PESCADO',
    title: 'Omega-3 con CoQ10\ny vitamina E',
    body: 'Omega Gen V combina omega-3 con coenzima Q10 y vitamina E, dos ingredientes que acompañan su base de aceite de pescado y tienen funciones diferentes en el organismo.',
    points: [
      [
        'EPA y DHA: qué estás comparando',
        'EPA y DHA son tipos de omega-3, y conocer su cantidad por porción permite comparar aceites de pescado más allá del peso total del aceite.',
      ],
      [
        'La pareja cúrcuma y piperina',
        'La piperina procede de la pimienta negra y favorece la absorción de componentes como la curcumina de la cúrcuma.',
      ],
      [
        'Una combinación ya reunida',
        'Los ingredientes vienen en cápsulas, así puedes tomar el aceite y sus componentes adicionales sin preparar una bebida.',
      ],
    ],
    formulaTitle: 'Aceite de pescado y nutrientes que lo acompañan',
    formulaBody:
      'Aceite de pescado, coenzima Q10, cúrcuma, piperina y vitamina E, en detalle.',
    related: [
      'immunocal-probio-3',
      'immunocal-platinum',
      'immunocal-original',
      'immunocal-optimizer',
    ],
  },
  'immunocal-probio-3': {
    theme: 'probio',
    eyebrow: 'Probióticos con prebiótico',
    tagline: 'Siete cepas probióticas junto con un prebiótico',
    accent: '#994a43',
    surface: '#f7eee7',
    ink: '#50312e',
    muted: '#795b54',
    storyBg: '#f0e0d5',
    storyInk: '#50312e',
    storyMuted: '#795b54',
    image: 'probio',
    imageAlt:
      'Fotografía editorial: arándanos rojos, una rama y lino natural en una mesa de piedra clara.',
    label: 'BENEFICIOS DE PROBIO 3+',
    title: 'Equilibrio intestinal,\ncomo parte de tu bienestar',
    body: 'Probio 3+ combina probióticos, prebiótico, arándano rojo y vitamina C, una fórmula pensada para complementar tu alimentación y acompañar el equilibrio natural de tu organismo.',
    points: [
      [
        'Equilibrio intestinal',
        'Sus cepas probióticas están seleccionadas para contribuir al equilibrio de la microbiota intestinal, la comunidad de microorganismos que vive en el intestino.',
      ],
      [
        'Apoyo a tus defensas',
        'Contiene vitamina C, un nutriente que contribuye al funcionamiento normal del sistema inmunitario.',
      ],
      [
        'Nutrición en una sola fórmula',
        'Reúne distintos componentes nutricionales en un solo producto, para que no tengas que incorporarlos por separado.',
      ],
    ],
    formulaTitle: 'Qué contiene Probio 3+',
    formulaBody:
      'Una combinación de microorganismos seleccionados, un ingrediente vegetal y nutrientes.',
    related: [
      'immunocal-omega-gen-v',
      'immunocal-original',
      'immunocal-optimizer',
      'immunotec-cafe',
    ],
  },
  'immunotec-cafe': {
    theme: 'cafe',
    eyebrow: 'Café soluble',
    tagline: 'El sabor del café colombiano, listo sin cafetera',
    accent: '#7a472d',
    surface: '#f3eadc',
    ink: '#402b22',
    muted: '#745b4b',
    storyBg: '#35251e',
    storyInk: '#fff5e3',
    storyMuted: '#dec9b5',
    image: 'cafe',
    imageAlt:
      'Fotografía editorial: una taza de café negro humeante sobre una mesa oscura de madera con lino y granos de café.',
    label: 'MÁS QUE UNA TAZA DE CAFÉ',
    title: 'Café colombiano,\ncon ingredientes adicionales',
    body: 'Immunotec Café combina el sabor del café colombiano con ganoderma, shiitake, fibra prebiótica y vitamina C, para darle un giro a tu pausa de siempre.',
    points: [
      [
        'Sabor que acompaña tu día',
        'Disfruta el sabor y el aroma del café colombiano por la mañana o cuando quieras hacer una pausa durante el día.',
      ],
      [
        'Una fórmula que va más allá',
        'Además del café soluble, incluye otros componentes nutricionales que hacen distinta cada taza.',
      ],
      [
        'Practicidad en cada sobre',
        'Llévalo al trabajo, de viaje o donde quieras, y prepáralo en pocos momentos con agua.',
      ],
    ],
    formulaTitle: 'Café colombiano con otros ingredientes',
    formulaBody:
      'Además de su base de café soluble, esta fórmula incorpora hongos de uso alimentario, fibra prebiótica y vitamina C.',
    related: [
      'immunocal-original',
      'immunocal-probio-3',
      'immunocal-optimizer',
      'immunocal-omega-gen-v',
    ],
  },
};
