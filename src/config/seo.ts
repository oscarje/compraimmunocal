/** Canonical pages only: retired redirects, legal notices and errors stay out of the sitemap. */
export const indexablePaths = new Set([
  '/',
  '/productos/',
  '/ciencia/',
  '/oportunidad-de-negocio/',
  '/productos/immunocal-original/',
  '/productos/immunocal-platinum/',
  '/productos/immunocal-sport/',
  '/productos/immunocal-optimizer/',
  '/productos/immunocal-performance/',
  '/productos/immunocal-omega-gen-v/',
  '/productos/immunocal-probio-3/',
  '/productos/immunotec-cafe/',
]);

export function siteOrigin(value: string): string {
  const url = new URL(value);
  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'PUBLIC_SITE_URL debe ser el origen del sitio, sin rutas, parámetros ni credenciales.',
    );
  }
  return url.origin;
}
export function canonicalUrl(path: string, base: string): string {
  const pathname = path.split(/[?#]/)[0] || '/';
  if (!pathname.startsWith('/') || pathname.startsWith('//'))
    throw new Error('Ruta canónica inválida.');
  return (
    siteOrigin(base) +
    (pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)
      ? pathname
      : pathname.replace(/\/+$/, '') + '/')
  );
}
export function serializeSchema(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
export function breadcrumbItems(path: string, title: string, base: string) {
  if (path === '/' || path === '/404.html') return [];
  const labels: Record<string, string> = {
    '/productos/': 'Productos',
    '/ciencia/': 'Ciencia y glutatión',
    '/oportunidad-de-negocio/': 'Oportunidad de negocio',
  };
  const items = [{ name: 'Inicio', item: canonicalUrl('/', base) }];
  if (path.startsWith('/productos/') && path !== '/productos/')
    items.push({ name: 'Productos', item: canonicalUrl('/productos/', base) });
  items.push({
    name: labels[path] || title.split('|')[0]!.trim(),
    item: canonicalUrl(path, base),
  });
  return items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    ...item,
  }));
}
export function pageGraph(options: {
  path: string;
  base: string;
  title: string;
  description: string;
  image: string;
  siteName: string;
  schema?: Record<string, unknown>;
}) {
  const { path, base, title, description, image, siteName, schema } = options;
  const origin = siteOrigin(base);
  const canonical = canonicalUrl(path, base);
  const websiteId = origin + '/#website';
  const pageId = canonical + '#webpage';
  const breadcrumb = breadcrumbItems(path, title, base);
  const extra = { ...schema };
  delete extra['@context'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: siteName,
        url: origin + '/',
        inLanguage: 'es-PE',
      },
      {
        '@type': path === '/productos/' ? 'CollectionPage' : 'WebPage',
        '@id': pageId,
        url: canonical,
        name: title,
        description,
        inLanguage: 'es-PE',
        isPartOf: { '@id': websiteId },
        primaryImageOfPage: { '@type': 'ImageObject', url: image },
        ...(breadcrumb.length
          ? { breadcrumb: { '@id': canonical + '#breadcrumb' } }
          : {}),
        ...extra,
      },
      ...(breadcrumb.length
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': canonical + '#breadcrumb',
              itemListElement: breadcrumb,
            },
          ]
        : []),
    ],
  };
}

export const productSEO: Record<
  string,
  { title: string; description: string }
> = {
  'immunocal-original': {
    title: 'Immunocal Original en Perú | Compra por WhatsApp',
    description:
      'Conoce Immunocal Original, una proteína de suero con cisteína que tu cuerpo utiliza para producir glutatión, y consulta su preparación y disponibilidad por WhatsApp en Perú.',
  },
  'immunocal-platinum': {
    title: 'Immunocal Platinum en Perú | Proteína con un aporte extra',
    description:
      'Conoce Immunocal Platinum, que reúne la base de suero de Immunocal con minerales y creatina en una sola mezcla, y consulta disponibilidad por WhatsApp en Perú.',
  },
  'immunocal-sport': {
    title: 'Immunocal Sport en Perú | Nutrición para tu entrenamiento',
    description:
      'Conoce Immunocal Sport, una combinación de proteína de suero y Nitro Boost para acompañar tu alimentación deportiva, y consulta por WhatsApp en Perú.',
  },
  'immunocal-optimizer': {
    title: 'Immunocal Optimizer en Perú | Tu complemento vegetal',
    description:
      'Conoce Immunocal Optimizer, una mezcla de frutas y verduras que puedes añadir a tus bebidas, y consulta cómo prepararlo y pedirlo por WhatsApp en Perú.',
  },
  'immunocal-performance': {
    title: 'Optimizer Performance en Perú | Cafeína con sabor naranja',
    description:
      'Conoce Optimizer Performance, una bebida de sabor naranja con cafeína vegetal, vitaminas C y B12 y selenio, y consulta su disponibilidad por WhatsApp en Perú.',
  },
  'immunocal-omega-gen-v': {
    title: 'Omega Gen V en Perú | Omega-3 para tu cuidado diario',
    description:
      'Conoce Omega Gen V, una combinación en cápsulas con omega-3 y otros ingredientes, y consulta por WhatsApp cómo pedirlo en Perú.',
  },
  'immunocal-probio-3': {
    title: 'Probio 3+ en Perú | Atención a tu bienestar digestivo',
    description:
      'Conoce Probio 3+, una fórmula con probióticos, prebiótico, arándano rojo y vitamina C, y consulta disponibilidad por WhatsApp en Perú.',
  },
  'immunotec-cafe': {
    title: 'Immunotec Café en Perú | Tu café, a tu manera',
    description:
      'Disfruta Immunotec Café negro, con leche, frío o caliente, una mezcla con ganoderma y shiitake que preparas sin cafetera, y consulta por WhatsApp en Perú.',
  },
};
