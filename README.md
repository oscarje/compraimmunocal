# Immunocal · Consultor independiente

Portal independiente de información sobre Immunotec, nutrición e investigación, orientado a Perú. Astro SSG, TypeScript estricto, Tailwind 4, Lucide y Content Collections. No incluye carrito, pagos ni base de datos.

## Estado de entrega

El código incluye 23 páginas de contenido y una 404, cuatro guías de producto, seis artículos, dos registros bibliográficos, filtros, navegación responsive, consentimiento y analítica desacoplada. Comercialización, WhatsApp, indexación y etiquetas externas están apagados por defecto. La recepción de prospectos es deliberadamente un componente deshabilitado y un endpoint que responde 503, no un sistema de captación listo para activarse.

**Validación actual:** dependencias instaladas, comprobación Astro sin errores, pruebas de lógica y build de 24 páginas completados. La revisión visual en navegador y las autorizaciones comerciales siguen pendientes. Ver [reporte de validación](docs/deployment/validation.md).

## Requisitos e instalación

Node.js 22.12+ (línea 22) o Node 24 LTS y npm 10+. Se selecciona Astro 6 como rama estable compatible con Node 22.22.2 del entorno; `^6.0.0` resuelve la última versión de esa rama. Revisar `npm view astro@6 engines` al instalar. La versión latest consultada exige Node 22.23.4+ y no es compatible con el runtime actual. Se debe generar y conservar `package-lock.json` al completar la primera instalación; usar `npm ci` desde entonces.

```bash
npm install
cp .env.example .env
npm run dev
```

Abre `http://127.0.0.1:4321`. No se requiere ninguna clave para consultar el contenido local.

```bash
npm run check          # tipos y plantillas Astro
npm run lint          # ESLint, TS y Astro
npm run format        # Prettier y plugin Astro
npm run format:check
npm test              # lógica crítica, sin dependencias externas
npm run build         # dist/ estático
npm run test:build    # SEO, rutas, enlaces y bloqueos del HTML generado
npm run preview
npx playwright install chromium
npm run test:e2e      # navegación, móvil, consentimiento y bloqueo de captación
npm run validate     # check + lint + unitarias + build + auditoría estática
```

## Organización

- `src/content.config.ts`: contratos Zod y loaders oficiales.
- `src/content/{products,blog,studies}`: contenido original en JSON y Markdown.
- `src/components`: layout, productos, ciencia, marketing y consentimiento.
- `src/config/site.ts`: configuración pública central y valores seguros por defecto.
- `src/lib/analytics`: consentimiento, atribución y eventos; sin SDK de proveedor.
- `src/lib/helpers/contact.ts`: WhatsApp y validación del dominio oficial.
- `src/pages`: rutas estáticas, dinámicas prerenderizadas, legales, robots y headers.
- `src/assets`: fotografías, fondos y recursos de marca optimizados, servidos con `astro:assets`.
- `functions/api/leads.ts`: barrera serverless opcional, no persiste información.
- `tests`, `scripts`: pruebas lógicas, navegador y HTML de producción.
- `docs`: trazabilidad, cumplimiento, campañas, medición y Cloudflare.

## Rutas

`/`, `/productos/` y ocho fichas de producto, `/ciencia/`, `/oportunidad-de-negocio/` y `/404.html`.

Las rutas antiguas del blog, presentación personal, presentación de Immunotec y guía de glutatión redirigen a las secciones vigentes. Ver `public/_redirects` y `astro.config.mjs`.

## Antes de habilitar funciones

1. Completar identidad legal, responsable de privacidad y datos del consultor. Confirmar autorizaciones para sitio externo, enlaces y publicidad con Immunotec.
2. Validar etiquetas y disponibilidad peruanas, condiciones comerciales actuales, certificaciones y licencia de fotografías. No sustituirlas por documentación internacional.
3. Configurar el dominio real (`PUBLIC_SITE_URL`) y proteger la revisión con Cloudflare Access. `noindex` no es control de acceso.
4. Revisar privacidad y proveedores, consentimiento y GTM. Las credenciales privadas nunca usan prefijo `PUBLIC_`.
5. Activar cada bandera solo con aprobación documentada. Comercialización + bandera específica + identidad validada son requisitos para enlaces. La indexación requiere además su propio permiso.
6. El formulario necesita implementación adicional del receptor, validación, seguridad y conservación; `PUBLIC_LEAD_FORM_ENABLED` por sí sola **no lo habilita**.

SEO y Search Console: [configuración y publicación](docs/maintenance/seo.md).

Detalles: [autorizaciones](docs/compliance/authorization.md), [fuentes](docs/research/sources.md), [conexión de GA4 y Clarity](docs/analytics/connection.md), [eventos y GTM](docs/analytics/events.md), [campañas](docs/advertising/campaign-plan.md), [despliegue](docs/deployment/cloudflare.md).

## Diseño y accesibilidad

Inter y Manrope locales mediante Fontsource, paleta azul/verde y gráficos vectoriales originales. Semántica HTML, enlace de salto, foco visible, menús con `details`, Escape, acordeones nativos, diálogo modal con foco nativo y respeto de movimiento reducido. Las pruebas automatizadas y una revisión manual de contraste, teclado y lector de pantalla son requisitos pendientes antes de declarar conformidad WCAG 2.2 AA.

## Identidad del sitio

El portal se presenta como un espacio de un consultor independiente de Immunotec enfocado en Immunocal. El nombre del consultor y el enlace de su canal se configuran tras validarlos. No se utiliza el logotipo corporativo ni se atribuye representación oficial.

## Inicio premium

El inicio se divide en siete secciones reutilizables y un selector informativo. Se eliminaron los empaques inventados. Las fotografías aprobadas se cargan automáticamente desde `src/assets/approved`; consulta [guía de archivos](src/assets/approved/README.md). Sin fotos se usa una composición tipográfica y los marcadores de desarrollo no se publican en el build. El build con indexación habilitada exige las cuatro fotos de producto.

Cambios, referencias, componentes y pendientes: [rediseño premium](docs/research/premium-home.md). Eventos nuevos: `hero_cta_click`, `product_finder_select`, `contact_intent_click`. Se mantiene la identidad de **Consultor independiente**, en singular.
# compraimmunocal
# compraimmunocal
