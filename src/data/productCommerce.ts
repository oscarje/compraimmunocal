import type { ImageMetadata } from 'astro';
import originalCover from '../assets/product-gallery/original-portada.webp';
import platinumCover from '../assets/product-gallery/platinum-portada.webp';

export interface ProductCommerce {
  description: string;
  ingredients: [string, string][];
  /** Presentation figures transcribed by the owner from their own products. */
  presentation?: [string, string][];
  allergen: string;
  benefits: string[];
  preparationTitle?: string;
  steps?: { title: string; text: string }[];
  preparationNote?: string;
  guideTitle: string;
  questions: { question: string; answer: string }[];
}

export const productCommerce: Record<string, ProductCommerce> = {
  'immunocal-original': {
    description:
      'Tu organismo produce glutatión de forma natural, mientras que Immunocal aporta proteína de suero sin desnaturalizar y cisteína, un componente que utiliza para producirlo.',
    ingredients: [
      [
        'Aislado de proteína de suero de leche',
        'Se obtiene del suero de la leche y aporta aminoácidos, las pequeñas unidades que tu cuerpo utiliza para formar sus propias proteínas.',
      ],
      [
        'Cisteína enlazada',
        'Es un aminoácido presente en esta proteína que tu cuerpo utiliza para producir su propio glutatión.',
      ],
    ],
    allergen: '',
    benefits: [
      'Aislado de proteína de suero de leche',
      'Elaborado para conservar su estructura original',
      'Puedes ajustar la consistencia con más líquido',
    ],
    guideTitle: 'Resuelve tus dudas sobre Original',
    questions: [
      {
        question: '¿Estoy tomando glutatión directamente?',
        answer:
        'Immunocal aporta nutrientes que tu cuerpo utiliza para producir glutatión, entre ellos la cisteína, que forma parte de su proteína de suero.',
      },
      {
        question: '¿Qué significa proteína sin desnaturalizar?',
        answer:
          'Significa que Immunocal se elabora para conservar la estructura natural de sus proteínas, por eso se recomienda prepararlo con bebidas frías y evitar los líquidos calientes.',
      },
      {
        question: '¿Qué cambia si elijo Platinum?',
        answer:
          'Platinum añade CMP y RMF, que incluyen minerales y creatina, mientras que Original se centra en la base de proteína de suero de la línea.',
      },
      {
        question: '¿Es adecuado si tengo alergia a la leche?',
        answer:
          'No, Immunocal Original contiene proteína derivada de la leche y no es adecuado para personas con alergia a las proteínas lácteas.',
      },
      {
        question: '¿Puedo darle variedad con Optimizer?',
        answer:
          'Sí, puedes combinarlo con Optimizer, que contiene una mezcla de frutas y vegetales para complementar tu nutrición.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '10 g'],
    ],
    preparationTitle: '¿Cómo se prepara?',
    steps: [
      {
        title: 'Agrega',
        text: 'Coloca 30 ml de agua o tu bebida fría favorita en un vaso mezclador.',
      },
      {
        title: 'Mezcla',
        text: 'Abre un sobre de Immunocal, añade su contenido y agita aproximadamente 15 segundos.',
      },
      {
        title: 'Disfruta',
        text: 'Puedes agregar más líquido si prefieres una textura más ligera.',
      },
    ],
    preparationNote: 'Evita los líquidos calientes.',
  },
  'immunocal-platinum': {
    description:
      'Platinum parte de la base de Immunocal Original y suma dos combinaciones propias, CMP y RMF, que reúnen componentes proteicos, minerales y creatina en una misma fórmula.',
    ingredients: [
      [
        'Proteína de suero de leche',
        'La base de Immunocal: aporta aminoácidos, incluida la cisteína que tu cuerpo utiliza para producir glutatión.',
      ],
      [
        'Componentes CMP',
        'CMP significa péptidos moduladores de citocinas, es decir, pequeñas partes de proteína que forman uno de los componentes adicionales de Platinum.',
      ],
      [
        'Minerales en forma de citratos y creatina',
        'Forman parte de RMF, sigla de fórmula moduladora de redox, y los citratos son la forma en que se incorporan estos minerales.',
      ],
    ],
    allergen: '',
    benefits: [
      'Las combinaciones CMP y RMF integradas',
      'Minerales en forma de citratos',
      'Preparación en frío, igual que Original',
    ],
    guideTitle: 'Lo que conviene saber de Platinum',
    questions: [
      {
        question: '¿Cuándo elegir Platinum en lugar de Original?',
        answer:
          'Platinum puede ser una opción si buscas reunir la proteína de suero de Immunocal con sus componentes adicionales, entre ellos minerales y creatina.',
      },
      {
        question: '¿Qué son CMP y RMF en palabras sencillas?',
        answer:
          'CMP reúne pequeñas partes de proteína, mientras que RMF combina minerales en forma de citratos con creatina, y estos son los nombres de las dos incorporaciones que distinguen a Platinum.',
      },
      {
        question: '¿Debo cambiar la bebida con la que lo preparo?',
        answer:
          'Puedes usar agua o una bebida fría que te guste, y así conservar las características de la proteína durante la preparación.',
      },
      {
        question: '¿Con qué puedo mezclar Immunocal Platinum?',
        answer:
          'Puedes prepararlo con agua, jugos naturales o tu bebida fría favorita, e incluso combinarlo con Immunocal Optimizer en el mismo vaso, siguiendo las indicaciones de ambos productos.',
      },
      {
        question: '¿Platinum también tiene origen lácteo?',
        answer:
          'Sí, al igual que Original contiene proteína de suero de leche, por lo que no es una alternativa para quienes tienen alergia a esa proteína.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '12,5 g'],
    ],
    preparationTitle: '¿Cómo se prepara?',
    steps: [
      {
        title: 'Agrega',
        text: 'Coloca agua o tu bebida fría favorita en un vaso mezclador.',
      },
      {
        title: 'Mezcla',
        text: 'Añade el contenido del sobre, cierra el vaso y agita hasta integrar el polvo.',
      },
      {
        title: 'Disfruta',
        text: 'Agrega más líquido si prefieres una textura ligera y disfrútalo recién preparado.',
      },
    ],
    preparationNote: 'Evita los líquidos calientes.',
  },

  'immunocal-sport': {
    description:
      'Immunocal Sport combina proteína de suero e ingredientes seleccionados para acompañar la nutrición durante la actividad física, tanto si entrenas como si disfrutas mantenerte en movimiento.',

    ingredients: [
      [
        'Proteína de suero de leche',
        'Aporta aminoácidos esenciales que contribuyen al mantenimiento de la masa muscular.',
      ],
      [
        'L-citrulina y extracto de remolacha',
        'Se relacionan con la producción natural de óxido nítrico, una sustancia que ayuda a relajar los vasos sanguíneos.',
      ],
      [
        'Cereza ácida y magnesio',
        'Complementan la fórmula deportiva, mientras que el magnesio contribuye al funcionamiento normal de los músculos.',
      ],
    ],

    allergen: '',

    benefits: [
      'Contribuye al mantenimiento muscular',
      'Combina proteína con nutrición deportiva',
      'Prácticos sobres para tu rutina',
    ],

    guideTitle: 'Todo lo que debes saber sobre Sport',

    questions: [
      {
        question: '¿Necesito ser deportista profesional?',
        answer:
          'No, está pensado tanto para deportistas profesionales como para personas que realizan actividad física y desean complementar su alimentación.',
      },
      {
        question: '¿Qué diferencia hay entre Sport y Original?',
        answer:
          'Ambos contienen proteína de suero, y Sport suma Nitro Boost y otros ingredientes que amplían su composición para la nutrición deportiva.',
      },
      {
        question: '¿Puedo tomarlo antes o después de entrenar?',
        answer:
          'Sí, Immunocal Sport está pensado para complementar la alimentación antes o después de realizar actividad física.',
      },
      {
        question: '¿Cuál es la diferencia entre Sport y Performance?',
        answer:
          'Sport aporta proteína de suero y componentes para la nutrición deportiva, mientras que Performance es una bebida con fuentes naturales de cafeína, vitaminas y selenio.',
      },
      {
        question: '¿Con qué puedo mezclar Immunocal Sport?',
        answer:
          'Puedes prepararlo con agua, jugos naturales o tu bebida fría favorita, y también combinarlo con otros productos compatibles de Immunotec.',
      },
      {
        question: '¿Puedo consumirlo si soy alérgico a la leche?',
        answer:
          'No, Immunocal Sport contiene proteína de suero de leche y no es adecuado para personas alérgicas a las proteínas lácteas.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '12,575 g'],
    ],
    preparationTitle: '¿Cómo se prepara?',
    steps: [
      {
        title: 'Agrega',
        text: 'Coloca agua o tu bebida fría favorita en un vaso mezclador.',
      },
      {
        title: 'Mezcla',
        text: 'Añade el contenido del sobre, cierra el vaso y agita hasta integrar el polvo.',
      },
      {
        title: 'Disfruta',
        text: 'Agrega más líquido si prefieres una textura ligera y disfrútalo recién preparado.',
      },
    ],
    preparationNote: 'Evita los líquidos calientes.',
  },
  'immunocal-optimizer': {
    description:
      'Immunocal Optimizer combina extracto de semilla de brócoli, frutas, verduras y selenio en una fórmula de base vegetal que complementa tu alimentación y ayuda a proteger tus células frente al estrés oxidativo.',
    ingredients: [
      [
        'Mezcla de frutas y vegetales',
        'Aporta fitonutrientes, compuestos presentes de forma natural en las plantas, entre ellos los polifenoles.',
      ],
      [
        'Sulforafano de semilla de brócoli',
        'Es un compuesto vegetal relacionado con NRF2, una vía que ayuda a regular la respuesta antioxidante de las células.',
      ],
      [
        'Selenio',
        'Es un mineral que participa en el funcionamiento de las enzimas antioxidantes, que forman parte de los sistemas de protección de tu cuerpo.',
      ],
    ],
    allergen: '',
    benefits: [
      'Compuestos vegetales de frutas y verduras',
      'Selenio dentro de la combinación antioxidante',
      'Admite mezclas con una proteína Immunocal',
    ],
    guideTitle: 'Encuentra tu forma de tomar Optimizer',
    questions: [
      {
        question: '¿Optimizer es otra proteína de suero?',
        answer:
          'A diferencia de Original, Platinum y Sport, que parten de proteína de suero, Optimizer tiene una base vegetal y reúne frutas, verduras y otros componentes.',
      },
      {
        question: '¿Qué es un fitonutriente?',
        answer:
          'Es un compuesto que se encuentra de forma natural en las plantas, y Optimizer reúne distintos fitonutrientes de su mezcla vegetal.',
      },
      {
        question: '¿Por qué se destaca el sulforafano?',
        answer:
          'Procede de la semilla de brócoli y se relaciona con los mecanismos de respuesta antioxidante de las células, por lo que es uno de los componentes que caracteriza a Optimizer.',
      },
      {
        question: '¿Se puede preparar junto con Immunocal?',
        answer:
          'Sí, puedes combinar ambos productos en una misma bebida fría y disfrutar de sus nutrientes en una sola preparación.',
      },
      {
        question: '¿Puede sustituir mis frutas y verduras?',
        answer:
          'Es un complemento a una alimentación variada, donde las frutas y verduras siguen teniendo su lugar; Optimizer añade un aporte vegetal en formato de bebida.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '6 g'],
    ],
    preparationTitle: '¿Cómo lo disfruto?',
    steps: [
      {
        title: 'Prepara',
        text: 'Ten lista agua o tu bebida fría favorita.',
      },
      {
        title: 'Integra',
        text: 'Añade el polvo y mezcla hasta integrarlo.',
      },
      {
        title: 'Hazlo tuyo',
        text: 'Ajusta la cantidad de líquido a tu gusto y disfruta su combinación de frutas y vegetales.',
      },
    ],
    preparationNote: 'Disfrútalo recién preparado.',
  },
  'immunocal-performance': {
    description:
      'Disfruta una bebida de sabor naranja con cafeína de origen vegetal, vitaminas y minerales, práctica para acompañarte en tus actividades diarias.',
    ingredients: [
      [
        'Guaraná, té verde y café verde',
        'Son tres fuentes naturales de cafeína que ayudan a mantener el estado de alerta y la concentración.',
      ],
      [
        'Vitaminas C y B12',
        'Contribuyen al metabolismo energético normal y ayudan a reducir el cansancio y la fatiga.',
      ],
      [
        'Selenio',
        'Es un mineral esencial que contribuye a proteger las células frente al estrés oxidativo.',
      ],
    ],
    allergen: '',
    benefits: [
      'Cafeína de origen vegetal',
      'Vitaminas C y B12',
      'Refrescante sabor naranja',
    ],

    guideTitle: 'Preguntas frecuentes sobre Performance',
    questions: [
      {
        question: '¿Puedo tomar Performance si también consumo café o té?',
        answer:
          'Sí, pero recuerda que Performance también contiene cafeína, así que considera la cantidad total que consumes durante el día.',
      },
      {
        question: '¿Cuál es el mejor momento para tomarlo?',
        answer:
          'Puedes disfrutarlo durante el día, según tus actividades y las indicaciones del envase, aunque si eres sensible a la cafeína conviene evitarlo cerca de la hora de dormir.',
      },
      {
        question: '¿Qué diferencia hay entre Sport y Performance?',
        answer:
          'Sport aporta proteína de suero para complementar la nutrición muscular, mientras que Performance ofrece una bebida refrescante con cafeína vegetal, vitaminas y selenio.',
      },
      {
        question: '¿Puedo combinar Performance con Immunocal?',
        answer:
          'Sí, puedes combinarlos siguiendo las indicaciones de ambos productos, y recuerda utilizar una bebida fría cuando incorpores Immunocal.',
      },
      {
        question: '¿Los niños pueden consumir Performance?',
        answer:
          'No, Performance contiene cafeína y no está recomendado para niños.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '5,2 g'],
    ],
    preparationTitle: '¿Cómo se prepara?',
    steps: [
      {
        title: 'Elige',
        text: 'Ten lista agua o tu bebida fría favorita.',
      },
      {
        title: 'Mezcla',
        text: 'Añade el polvo a tu bebida y mezcla bien.',
      },
      {
        title: 'Disfruta',
        text: 'Ajusta el líquido según tu preferencia y disfruta su sabor naranja.',
      },
    ],
    preparationNote:
      'Considera también la cafeína de otras bebidas que consumas.',
  },
  'immunocal-omega-gen-v': {
    description:
      'Complementa tu alimentación con una fórmula que reúne omega-3 y otros nutrientes seleccionados, pensada para acompañar tu bienestar y formar parte de una rutina de cuidado diario.',
    ingredients: [
      [
        'Aceite de pescado',
        'Aporta omega-3, incluidos EPA y DHA, tipos de grasa que forman parte de las membranas de tus células.',
      ],
      [
        'Coenzima Q10',
        'También conocida como CoQ10, participa en los procesos con los que las células producen energía.',
      ],
      [
        'Cúrcuma y piperina',
        'La cúrcuma aporta compuestos vegetales; la piperina, procedente de la pimienta negra, favorece la absorción de componentes como la curcumina.',
      ],
      [
        'Vitamina E',
        'Una vitamina antioxidante que acompaña a los ácidos grasos de la fórmula.',
      ],
    ],
    allergen: '',
    benefits: [
      'Omega-3 marino con EPA y DHA',
      'Incluye cúrcuma, piperina y vitamina E',
      'Formato en cápsulas, sin vaso mezclador',
    ],

    guideTitle: 'Preguntas frecuentes sobre Omega Gen V',
    questions: [
      {
        question: '¿Omega Gen V es solo para personas mayores?',
        answer:
          'No está pensado exclusivamente para adultos mayores, aunque también puede ser una opción para otros adultos que buscan complementar su alimentación y siguen las indicaciones del producto.',
      },
      {
        question: '¿Qué puedo esperar al consumirlo?',
        answer:
          'Su propósito es aportar nutrientes que complementen tu alimentación, no producir cambios inmediatos ni sustituir hábitos saludables.',
      },
      {
        question: '¿Puedo combinarlo con Immunocal Original o Platinum?',
        answer:
          'Pueden formar parte de una misma rutina de suplementación si respetas las indicaciones de cada producto y consideras tus necesidades nutricionales.',
      },
      {
        question: '¿Es necesario tomarlo todos los días?',
        answer:
          'Sigue las recomendaciones del envase para la frecuencia y la cantidad, y ajusta la constancia a tus necesidades nutricionales.',
      },
      {
        question: '¿Puedo tomarlo si ya consumo otras vitaminas?',
        answer:
          'Puede ser posible, pero revisa cuánto aporta cada suplemento para evitar un consumo excesivo de los mismos nutrientes.',
      },
      {
        question: '¿Quiénes deben tener precauciones?',
        answer:
          'Las personas alérgicas al pescado deben evitarlo, y si tomas anticoagulantes, estás embarazada o tienes alguna condición médica, consulta con un profesional de salud antes de consumirlo.',
      },
    ],
    presentation: [['Presentación', '120 cápsulas']],
  },
  'immunocal-probio-3': {
    description:
      'Probio 3+ reúne siete cepas probióticas y un prebiótico, junto con arándano rojo y vitamina C, para complementar tu alimentación y acompañar tu bienestar digestivo.',
    ingredients: [
      [
        '7 cepas probióticas',
        'Son distintos tipos de bacterias beneficiosas que forman parte de la composición del producto.',
      ],
      [
        'Prebiótico',
        'Es un componente que sirve de alimento a determinadas bacterias beneficiosas del intestino.',
      ],
      [
        'Extracto de arándano rojo',
        'Ingrediente de origen vegetal que contiene compuestos naturales como los polifenoles.',
      ],
      [
        'Vitamina C',
        'Nutriente esencial que el organismo necesita obtener a través de la alimentación.',
      ],
    ],
    allergen: '',
    benefits: [
      'Probióticos y su complemento prebiótico',
      'Arándano rojo dentro de la mezcla',
      'La vitamina C contribuye a las defensas',
    ],
    guideTitle: 'Entiende tu elección digestiva',
    questions: [
      {
        question: '¿Probiótico y prebiótico son lo mismo?',
        answer:
          'Los probióticos son microorganismos beneficiosos y el prebiótico les sirve de alimento, por eso Probio 3+ reúne ambos en una misma fórmula.',
      },
      {
        question: '¿Qué quiere decir microbiota intestinal?',
        answer:
          'Es la comunidad de microorganismos que vive en tu intestino, y cuidar su equilibrio forma parte de la salud digestiva.',
      },
      {
        question: '¿Para qué incluye arándano y vitamina C?',
        answer:
          'El arándano aporta compuestos antioxidantes, y la vitamina C también cumple esa función y contribuye al funcionamiento normal del sistema inmunitario.',
      },
      {
        question: '¿Es un polvo para preparar?',
        answer:
          'Probio 3+ viene en cápsulas, así puedes incorporarlo a tu rutina sin preparar una bebida ni utilizar un mezclador.',
      },
      {
        question: '¿En qué se diferencia de Immunocal Original?',
        answer:
          'Probio 3+ se centra en el equilibrio intestinal, mientras que Original aporta proteína de suero y nutrientes que tu cuerpo utiliza para producir glutatión, así que tienen enfoques nutricionales distintos.',
      },
    ],
    presentation: [['Presentación', '30 cápsulas']],
  },
  'immunotec-cafe': {
    description:
      'Disfruta un café de sabor colombiano que combina ganoderma, shiitake, fibra prebiótica y vitamina C, una propuesta diferente para tus momentos favoritos del día.',
    ingredients: [
      [
        'Café soluble colombiano',
        'Es el ingrediente principal de la mezcla y aporta el sabor característico del café colombiano.',
      ],
      [
        'Ganoderma y shiitake',
        'Son dos variedades de hongos utilizados en la alimentación y forman parte de la composición de este producto.',
      ],
      [
        'Fibra prebiótica',
        'Un tipo de fibra que sirve de alimento a determinadas bacterias beneficiosas del intestino.',
      ],
      [
        'Vitamina C',
        'Es un nutriente esencial que contribuye al funcionamiento normal del sistema inmunitario.',
      ],
    ],
    allergen: 'Contiene edulcorantes y no está recomendado para niños.',
    benefits: [
      'No necesita filtros ni cafetera',
      'Se puede preparar con bebida vegetal',
      'La mezcla contiene ganoderma y shiitake',
    ],
    guideTitle: 'Tu café, sin complicaciones',
    questions: [
      {
        question: '¿Es café soluble o necesito prepararlo en cafetera?',
        answer:
          'Es soluble, así que solo necesitas disolverlo en agua o en tu bebida favorita, sin cafetera ni filtros.',
      },
      {
        question: '¿Se puede tomar con leche o bebida vegetal?',
        answer:
          'Sí, la leche o una bebida vegetal le dan una textura más cremosa, aunque también puedes tomarlo negro, frío o caliente.',
      },
      {
        question: '¿Qué son el ganoderma y el shiitake?',
        answer:
          'Son hongos utilizados en la alimentación que en esta fórmula acompañan al café, junto con fibra prebiótica y vitamina C.',
      },
      {
        question: '¿La fórmula incluye edulcorantes?',
        answer:
          'Sí, contiene edulcorantes, algo a tener en cuenta si prefieres un café sin ellos, y no está recomendado para niños.',
      },
      {
        question: '¿Cómo lo combino con Immunocal?',
        answer:
          'Puedes preparar el café caliente o frío, pero si vas a añadir Immunocal, deja que se enfríe antes porque su proteína se prepara en frío.',
      },
    ],
    presentation: [
      ['Presentación', '30 sobres'],
      ['Contenido por sobre', '3 g'],
    ],
    preparationTitle: '¿Cómo preparo mi café?',
    steps: [
      {
        title: 'Agrega',
        text: 'Coloca un sobre en una taza de agua o de tu bebida favorita.',
      },
      {
        title: 'Mezcla',
        text: 'Remueve hasta que el café se disuelva.',
      },
      {
        title: 'Disfruta',
        text: 'Tómalo negro, con leche o con una bebida vegetal, frío o caliente.',
      },
    ],
    preparationNote:
      'Si lo combinas con Immunocal, deja enfriar el café antes de añadir la proteína.',
  },
};

export const coverPhotos: Record<string, ImageMetadata> = {
  'immunocal-original': originalCover,
  'immunocal-platinum': platinumCover,
};
