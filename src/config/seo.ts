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

export const indexing = true;

export function canIndex(origin: string) {
  const url = new URL(origin);
  return (
    indexing &&
    url.protocol === 'https:' &&
    !/(^|\.)(localhost|example)$|^127\.|^\[::1\]$/.test(url.hostname)
  );
}

export function siteOrigin(value?: string): string {
  const url = new URL(value || 'http://localhost:4321');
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
    title: 'Immunocal Original en Perú | Preparación y presentación',
    description:
      'Consulta la presentación de Immunocal Original en Perú, su proteína de suero con cisteína, cómo prepararlo y su disponibilidad por WhatsApp.',
  },
  'immunocal-platinum': {
    title: 'Immunocal Platinum en Perú | Suero, minerales y creatina',
    description:
      'Explora la composición de Immunocal Platinum con proteína de suero, minerales y creatina. Consulta su preparación y disponibilidad en Perú.',
  },
  'immunocal-sport': {
    title: 'Immunocal Sport en Perú | Nutrición para tu entrenamiento',
    description:
      'Conoce los componentes de Immunocal Sport y Nitro Boost, cómo prepararlos y cómo consultar su disponibilidad en Perú por WhatsApp.',
  },
  'immunocal-optimizer': {
    title: 'Immunocal Optimizer en Perú | Tu complemento vegetal',
    description:
      'Descubre la mezcla de frutas y verduras de Immunocal Optimizer. Revisa sus ingredientes y preparación y consulta disponibilidad en Perú.',
  },
  'immunocal-performance': {
    title: 'Optimizer Performance en Perú | Cafeína con sabor naranja',
    description:
      'Consulta los ingredientes de Optimizer Performance, bebida de naranja con cafeína vegetal, vitaminas C y B12 y selenio, y cómo pedirla en Perú.',
  },
  'immunocal-omega-gen-v': {
    title: 'Omega Gen V en Perú | Omega-3 para tu cuidado diario',
    description:
      'Revisa los ingredientes y la presentación en cápsulas de Omega Gen V con omega-3. Consulta cómo pedirlo en Perú por WhatsApp.',
  },
  'immunocal-probio-3': {
    title: 'Probio 3+ en Perú | Atención a tu bienestar digestivo',
    description:
      'Conoce la fórmula de Probio 3+ con probióticos, prebiótico, arándano rojo y vitamina C. Consulta su presentación y disponibilidad en Perú.',
  },
  'immunotec-cafe': {
    title: 'Immunotec Café en Perú | Preparación e ingredientes',
    description:
      'Descubre cómo preparar Immunotec Café con ganoderma y shiitake, frío o caliente, sin cafetera. Consulta disponibilidad en Perú por WhatsApp.',
  },
};
