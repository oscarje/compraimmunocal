# CompraImmunocal · Informe técnico local

Se mantuvieron Astro estático, las ocho fichas, sus contenidos y la política de precios privados. No se publicaron cambios ni se conectaron cuentas.

## Hallazgos y cambios

- `src/config/seo.ts:17` y `astro.config.mjs:15` centralizan el origen. Se retiró el dominio de ejemplo. El modo de revisión usa localhost si falta la URL. Los títulos y descripciones se ajustaron por producto. Se corrigió el salto de H2 a H4 en Ciencia y se añadió el H2 del catálogo. Se verificaron canónicas, imágenes sociales absolutas, datos Product, WebSite, WebPage y migas. Sin precios, ofertas ni valoraciones inventadas. El marcado no garantiza resultados enriquecidos.
- `src/components/media/VideoPlayer.astro:16` sustituye los iframes iniciales con enlaces navegables por teclado, miniaturas diferidas de i.ytimg.com y un marco de proporción fija. Pulsar carga YouTube con dominio de privacidad mejorada y el segundo de inicio original. Sin JavaScript se abre el enlace. Las miniaturas sí necesitan red.
- `src/components/home/HeroSlider.astro:150` añade pausa y elimina el ocultamiento del contenido hasta terminar la decodificación. Se mantienen las imágenes WebP responsivas, la prioridad inicial y las fuentes diferidas de las demás diapositivas. El carrusel del catálogo pausa su temporizador fuera de pantalla. Se mantiene Manrope local y no se añadió hidratación de frameworks.
- `src/components/editorial/Contact.astro` centraliza el enlace, los atributos y la clasificación de interacciones. Se retiró el botón deshabilitado duplicado de la portada. Se mantuvieron el número y los mensajes. La navegación móvil actualiza su nombre accesible y se cierra al pulsar fuera.
- `src/components/products/ProductDetail.astro:128` añade acceso a preguntas frecuentes. La barra móvil ya existente se oculta mientras están abiertos el menú, el consentimiento o el diálogo de ampliación. Se reservó espacio para el foco. La galería evita contabilizar reselecciones. Se conservan los ingredientes, instrucciones y datos nutricionales que existían para cada presentación, sin completar datos ausentes por inferencia.
- `src/lib/analytics/client.ts:339` distingue contacto comercial, general y de oportunidad. Contar únicamente whatsapp_click como salida. Los eventos de contexto no son conversiones adicionales. Se retiró view_product redundante, se conserva view_item y se mide la activación del vídeo, no la reproducción confirmada. Se evita heredar campos de contacto entre eventos. Las UTM se filtran y persisten durante la sesión con consentimiento. Usar solo códigos de campaña, nunca datos de personas.
- `astro.config.mjs:85` genera CSP con hashes de módulos inline y orígenes permitidos. Se restringen marcos, objetos, base y formularios. La política no limita todas las conexiones o imágenes. Se comprobó el escape de JSON-LD y la ausencia de .env y archivos PEM o KEY versionados. Esto no equivale a un análisis exhaustivo de secretos. Verificar que el servidor entregue las cabeceras y que no transforme los scripts.

## Resultados

| Comprobación              | Resultado local                                                                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| npm run validate          | Correcto. Astro y TypeScript sin errores ni avisos, ESLint correcto, 8 suites y compilación de 13 páginas                                                                                |
| Pruebas individuales      | 36 correctas. Incluyen consentimiento, interacción, atribución, carrusel, datos, colores de producto y SEO                                                                               |
| npm run test:build        | 13 páginas. Recursos, anclas, encabezados, textos alternativos, enlaces HTTPS, hashes y codificación de 54 enlaces de WhatsApp                                                           |
| npm run seo:check         | Revisión local con 0 indexables. Compilación adicional con origen de prueba HTTPS y 12 indexables. Sitemap y robots coherentes, 404 excluida                                             |
| npm run audit:performance | Recursos locales referenciados presentes. HTML de portada de 91 064 a 89 087 bytes sin comprimir, con medición desactivada. Iframes iniciales de 16 a 0 en conjunto, de 2 a 0 en portada |
| Playwright                | 20 casos detectados. El servidor local falla por EPERM y Chromium no puede iniciar en el entorno. La matriz de 13 rutas por 9 anchos quedó implementada sin ejecutar                     |
| Auditorías npm            | npm audit, npm audit --omit=dev y npm outdated fallaron por EAI_AGAIN al resolver registry.npmjs.org                                                                                     |

La auditoría publicada aportada indica 84 móvil, 98 escritorio, 100 de accesibilidad, 96 de buenas prácticas y 69 SEO. No hay una segunda medición de Lighthouse. Los bytes de HTML no representan la transferencia completa. Quedan pendientes TBT, LCP, CLS, contraste completo, teclado y validación visual en 320, 360, 375, 390, 414, 768, 1024, 1440 y 1920 px. Se comprobó la estructura de los enlaces externos, sin solicitudes HTTP a los destinos.

## Dependencias y riesgos pendientes

Se eliminó @fontsource-variable/inter de los manifiestos y la instalación local. No hubo actualizaciones forzadas. Se migraron los iconos a @lucide/astro 1.94.0. ESLint 9.39.5 sigue marcado como obsoleto en desarrollo. La obsolescencia no demuestra una vulnerabilidad. De los 14 avisos históricos no se puede confirmar cuántos continúan ni atribuir correcciones. Repetir ambas auditorías con acceso al registro antes de decidir actualizaciones.

## Configuración de compilación

- PUBLIC_SITE_URL debe ser el origen HTTPS real. La indexación está activa por defecto con el origen HTTPS configurado. PUBLIC_GOOGLE_SITE_VERIFICATION es opcional para Search Console. Enviar /sitemap-index.xml tras verificar el dominio.
- PUBLIC_ANALYTICS_ENABLED y PUBLIC_PRIVACY_APPROVED activan el mecanismo de consentimiento y medición. PUBLIC_GTM_ID identifica el contenedor. GA4, Clarity, Ads y Meta se configuran en GTM. Consultar [conexión y deduplicación](../analytics/connection.md). Verificar las etiquetas reales y su CSP por separado.
- PUBLIC_OFFICIAL_STORE_ENABLED y PUBLIC_OFFICIAL_CONSULTANT_URL son opcionales. WhatsApp funciona sin variables. El formulario de prospectos permanece desactivado. Ningún secreto debe llevar el prefijo PUBLIC_.

## Archivos del cambio

- `.env.example`
- `README.md`
- `astro.config.mjs`
- `docs/analytics/connection.md`
- `docs/analytics/events.md`
- `docs/deployment/cloudflare.md`
- `eslint.config.mjs`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `scripts/check-seo.mjs`
- `scripts/verify-build.mjs`
- `src/components/editorial/Contact.astro`
- `src/components/home/HeroSlider.astro`
- `src/components/home/ProductLine.astro`
- `src/components/layout/SEOHead.astro`
- `src/components/marketing/ContactAction.astro`
- `src/components/media/VideoSection.astro`
- `src/components/media/VideoTestimonials.astro`
- `src/components/products/ProductBuyButton.astro`
- `src/components/products/ProductDetail.astro`
- `src/components/products/ProductGallery.astro`
- `src/config/seo.ts`
- `src/config/site.ts`
- `src/layouts/EditorialLayout.astro`
- `src/lib/analytics/client.ts`
- `src/lib/analytics/core.ts`
- `src/lib/productDetail.ts`
- `src/pages/ciencia/index.astro`
- `src/pages/productos/index.astro`
- `src/styles/editorial.css`
- `src/styles/opportunity.css`
- `src/styles/product-detail.css`
- `src/styles/science.css`
- `tests/analytics.test.ts`
- `tests/browser.spec.ts`
- `tests/core.test.ts`
- `src/components/media/VideoPlayer.astro` (nuevo)
- `docs/maintenance/optimizacion.md` (nuevo)
