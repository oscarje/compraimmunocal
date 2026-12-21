# Validación de esta entrega

Fecha: 2026-11-09. Entorno: Node 22.22.2, npm 11.21.1.

## Estado actual: rediseño premium del inicio

- `npm run check`: 66 archivos, cero errores/advertencias/hints.
- `npm test`: cuatro archivos de pruebas correctos; incluyen ejecución real del script del selector en un DOM simulado y eventos nuevos con bloqueo por consentimiento.
- `npm run build`: 24 páginas estáticas generadas; todas las rutas anteriores conservadas y nueva `/sobre-mi/`.
- `npm run test:build`: rutas, SEO único, H1, enlaces, imágenes y gates correctos; cuatro opciones de selector, sin empaques ficticios ni marcadores de desarrollo en el HTML de producción.
- `npm run test:e2e`: no pudo iniciar el servidor de la configuración en este entorno. El host de navegador de CUA tampoco está disponible. No se declara revisión visual, responsive o de lector de pantalla completada.
- Fotos reales, retrato y datos comerciales pendientes: `src/assets/approved/README.md` y `docs/research/premium-home.md`. La compilación para revisión no sustituye esas autorizaciones.

## Validación posterior al cambio de identidad

Con las dependencias ya instaladas: `npm run check` terminó sin errores ni advertencias (dos avisos de deprecación); `npm test` pasó las tres suites; `npm run build` generó 23 páginas. La identidad pública es Immunocal · Consultores independientes. Las limitaciones de instalación que se describen a continuación corresponden a la primera entrega y están resueltas. Quedan pendientes la revisión visual y la validación de proveedores reales.

## Historial de la primera entrega

- Consulta de fuentes primarias y registro de sus limitaciones.
- `npm install --offline`: ENOTCACHED para @astrojs/check; Astro no está en la caché local.
- `npm install --fetch-retries=0 --fetch-timeout=12000`: EAI_AGAIN al resolver registry.npmjs.org.
- `npm test` y ejecución directa con `node --experimental-strip-types tests/core.test.ts`: trece casos correctos entre `core.test.ts`, `content.test.ts` y `analytics.test.ts` (también ejecutados directamente). Cubren gates de WhatsApp, URLs, consentimiento, UTM, rutas, API cerrada, referencias de productos, seis artículos y registro de afirmaciones. La ejecución del módulo analítico en un DOM simulado verifica cero solicitudes previas al consentimiento, una carga GTM, una page_view, retiro de permisos, saneamiento de URL y ausencia de leads/ventas ficticios.
- `npm run build` y `npm run check`: no ejecutables por ausencia del binario astro.
- `npm run lint`: no ejecutable por ausencia de eslint.
- `npm run dev -- --port 4321`: no ejecutable por ausencia de Astro; no se ha abierto una vista local.
- Parseo de frontmatter, scripts y plantillas de 30+ componentes/páginas Astro mediante un parser local: cero errores sintácticos detectados. Es una comprobación heurística y no prueba compilación.
- Transpilación sintáctica de archivos TypeScript con una instalación local existente: cero errores detectados.
- Type checking estricto de `core.ts`, `client.ts`, helper de contacto y endpoint, con TypeScript local y `skipLibCheck`: correcto. Sin esa opción aparece un conflicto en tipos Node heredados de un directorio superior ajeno al proyecto. No sustituye `astro check`.
- Prettier recuperado de la caché local: formateados TS, JS, JSON, CSS y Markdown. El plugin Astro no está disponible, por lo que falta formatear/verificar las plantillas Astro.

## Preparado, pendiente de ejecutar con dependencias

- Type checking de Astro, lint y formato de todos los archivos.
- Generación HTML, revisión de enlaces, metadatos, imágenes y rutas con `npm run test:build`.
- Playwright: menú móvil, navegación a producto, ancho móvil, teclado y Escape, consentimiento con GTM interceptado, retiro y bloqueo de formulario/contacto.
- Vista real escritorio/móvil, contraste, lector de pantalla, Core Web Vitals y auditoría de accesibilidad.
- GTM Preview/GA4 DebugView reales y revisión de etiquetas por proveedor.

## Alcance de la primera entrega (histórico)

Hay código y contenido reales en el repositorio. No se ha demostrado aún que compile, arranque Astro o se visualice correctamente. No se ha producido `dist`, no hay URL desplegada y no se ha generado lockfile. Los scripts de verificación fallan ante la ausencia de sus requisitos; no sustituyen el build con una maqueta o un generador alternativo.

Completar `npm install`, conservar el lockfile, ejecutar `npm run validate` y las comprobaciones de navegador antes de considerar esta versión lista para despliegue privado de revisión.
