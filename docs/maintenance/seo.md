# SEO de las páginas vigentes

Se optimizaron las páginas actuales para búsquedas sobre Immunocal e Immunotec en Perú, manteniendo la identidad de consultora independiente y la información verificable de los productos.

## Cambios implementados

- Títulos y descripciones únicos, más concisos y específicos para cada fórmula. Se retiró la coletilla automática que alargaba todos los títulos y la referencia genérica a compra por WhatsApp en las fichas.
- Los encabezados del catálogo y Ciencia nombran directamente su contenido. Las fichas conservan su nombre de producto como H1.
- URLs canónicas consistentes, sin parámetros ni fragmentos, con una sola convención de barra final. El origen del sitio se valida para evitar rutas o parámetros introducidos accidentalmente en `PUBLIC_SITE_URL`.
- Open Graph y Twitter con la fotografía propia del producto en sus ocho fichas, y una imagen general para el resto.
- JSON-LD por página: WebSite, WebPage/CollectionPage/ContactPage/ItemPage, migas de navegación y Product en las fichas. El JSON se escapa sin alterar el contenido ni permitir cierres de etiquetas script.
- El sitemap incluye exclusivamente las 12 rutas vigentes destinadas a buscadores. Se excluyen redirecciones antiguas, páginas legales y errores. La 404 conserva `noindex`; las rutas legales antiguas redirigen a Inicio.
- `robots.txt` permite acceder al HTML para que el buscador lea las instrucciones `noindex`; no se usa el bloqueo de rastreo como sustituto de la exclusión de resultados. La revisión conserva su cabecera X-Robots-Tag. Para privacidad real del despliegue, usar los controles de acceso del alojamiento.
- Las páginas y enlaces independientes de Contacto, Cookies y Términos se retiraron después por petición del usuario; las preferencias se gestionan en el aviso compacto.
- Se conservaron las optimizaciones previas de imágenes, fuentes y carga diferida.

No se añadieron precios, disponibilidad, estrellas ni reseñas inventadas. Product describe los productos, pero sin ofertas o reseñas verificadas estas páginas no cumplen necesariamente los requisitos de Google para resultados enriquecidos de productos. No se declara elegibilidad automática.

## Activar en el dominio final

La configuración actual aún no tiene un dominio de producción y `PUBLIC_INDEXING_ENABLED` está desactivado. No se cambian esos valores a un dominio ficticio. Para publicar:

```dotenv
PUBLIC_SITE_URL=https://TU-DOMINIO-REAL
PUBLIC_INDEXING_ENABLED=true
```

La configuración existente requiere además `PUBLIC_COMMERCIAL_AUTHORIZED=true`. Esta bandera ya está habilitada en el entorno local revisado; los despliegues pueden tener variables distintas. Las variables `PUBLIC_` se incorporan en el build: recompilar y desplegar después de modificarlas. Mantener la indexación apagada en Preview.

Tras generar la publicación:

```bash
npm run build
npm run test:build
npm run seo:check
```

El comprobador SEO analiza las páginas generadas, los canonicals, el JSON-LD, las fotografías de producto, robots y las URLs exactas del sitemap. En revisión comprueba la estructura y avisa que la indexación aún está apagada. No es una medición de posicionamiento.

## Conectar Google Search Console

1. Abre [Search Console](https://search.google.com/search-console/), añade una propiedad de dominio y verifica la propiedad con el registro DNS TXT que indique Google.
2. Si prefieres una propiedad de prefijo de URL y verificación por etiqueta HTML, coloca únicamente el valor del atributo `content` del token de Google en `PUBLIC_GOOGLE_SITE_VERIFICATION`, recompila y despliega. Ese campo no realiza la verificación DNS de una propiedad de dominio.
3. Envía `https://TU-DOMINIO-REAL/sitemap-index.xml` cuando el sitio público genere el sitemap y no tenga `noindex`.
4. Usa Inspección de URLs en Inicio, catálogo y una ficha para comprobar rastreo, canonical e indexación.
5. Revisa Rendimiento: consultas, impresiones, clics, CTR y posición media. GA4 explica lo que ocurre dentro de la web; Search Console explica su aparición en las búsquedas.

El registro de propiedad y el envío del sitemap requieren acceso a tu cuenta y al dominio. No se realizaron acciones en cuentas externas ni se publicó el sitio en esta sesión.

## Verificación

Las pruebas de SEO cubren normalización de URLs, escape de JSON-LD, jerarquía de las migas, metadatos por producto y exclusión de rutas retiradas. Se valida además una compilación aislada con dominio de prueba e indexación activa, sin cambiar `.env` ni publicar nada, para verificar el sitemap y los robots de la versión pública.

Resultado: tipos sin diagnósticos, ESLint correcto y siete suites de pruebas correctas; validación de 13 páginas en revisión y de 12 rutas indexables en una compilación pública aislada. Se comprobó que los sitemaps excluyan los redireccionamientos y las páginas legales; la salida temporal se eliminó después.

La revisión visual en navegador no está disponible en este entorno. Las comprobaciones locales no sustituyen la inspección de la URL desplegada en Search Console ni sus herramientas de resultados enriquecidos. Los tamaños elegidos para títulos y descripciones son criterios editoriales; Google puede adaptar el título o el fragmento y no tiene un límite universal de caracteres.

## Fuentes

- [Guía SEO de Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es).
- [Títulos](https://developers.google.com/search/docs/appearance/title-link?hl=es) y [descripciones](https://developers.google.com/search/docs/appearance/snippet?hl=es).
- [Noindex y rastreo](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=es).
- [Requisitos de Product](https://developers.google.com/search/docs/appearance/structured-data/product-snippet?hl=es).
- [Verificar la propiedad](https://support.google.com/webmasters/answer/9008080?hl=es).
