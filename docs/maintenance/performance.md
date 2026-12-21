# Limpieza y rendimiento

Actualización posterior: por petición del usuario se retiraron también Contacto, Cookies y Términos; quedan 13 páginas con contenido. La tabla siguiente corresponde a la limpieza inicial. Ver `../design/compact-consent.md`.

Se revisaron los enlaces desde Inicio, las importaciones de componentes, los recursos de CSS y las cargas dinámicas del carrusel. Las páginas retiradas no eran alcanzables desde la navegación vigente; esto no es una medición de tráfico externo.

## Resultado medido

| Métrica               |            Antes |          Después |
| --------------------- | ---------------: | ---------------: |
| Publicación estática  | 67.244.062 bytes | 15.655.391 bytes |
| Archivos publicados   |              309 |              267 |
| Páginas con contenido |               26 |               16 |

Reducción del tamaño total: **76,7 %**. El peso publicado incluye las variantes adaptables de imágenes; no equivale a los bytes descargados en una visita ni a una mejora de tiempos del 76,7 %.

## Cambios

- Se retiraron 43 imágenes sin consumidores vigentes: versiones antiguas, referencias de diseño y fondos anteriores. El inventario está en `removed-assets.json`.
- Diecisiete imágenes activas de productos, fondos y colaboración se trasladaron de `public` a `src/assets` y se optimizaron. Un fondo adicional migrado se retiró al confirmar que ninguna campaña lo usa. Así no se publican los PNG originales junto a sus variantes optimizadas.
- Las dos portadas PNG de galerías se convirtieron a WebP. Se conservaron las tablas y gráficos nutricionales activos.
- Las tarjetas de productos usan WebP y tamaños de 240, 400 y 640 píxeles, con `sizes` ajustado a sus columnas.
- Las imágenes grandes de las galerías secundarias reciben su URL al seleccionarlas. Las miniaturas y la primera fotografía mantienen su carga normal; el zoom conserva los controles existentes.
- El fondo inferior de Inicio utiliza una imagen adaptable con carga diferida, en lugar de una imagen de CSS solicitada al cargar la página.
- La tipografía publica un único archivo variable latino, compatible con español, con `font-display: swap` y precarga. Los recursos versionados mantienen un año de caché; las imágenes públicas tienen un día y revalidación posterior.
- Se eliminaron los componentes huérfanos `FAQAccordion` y `editorial/ProductGrid`.

## Rutas retiradas

El blog y sus seis artículos, `/sobre-mi/`, `/sobre-immunotec/` y `/ciencia/que-es-el-glutation/` redirigen a las secciones actuales. Son diez páginas retiradas. `public/_redirects` define redirecciones HTTP 301 para Cloudflare Pages; la configuración de Astro también genera páginas de respaldo con redirección para otros alojamientos estáticos.

Las URL de los artículos retirados siguen redirigiendo a secciones vigentes. Sus borradores Markdown se eliminaron del repositorio durante la limpieza de archivos sin uso.

## Validación

Astro check sin diagnósticos, ESLint correcto y cinco suites de pruebas correctas. La compilación y la comprobación de las 16 páginas con contenido verificaron SEO, encabezados, enlaces, imágenes y autorizaciones. `npm run audit:performance` verifica también los archivos de `srcset`, imágenes diferidas y destinos de las redirecciones, e imprime el tamaño de la publicación.

No se midieron Lighthouse, LCP ni tiempos reales de red. Las pruebas de navegador requieren un servidor local y el entorno restringido ha devuelto `listen EPERM` al intentar abrirlo. No se afirma una revisión visual de todas las páginas completada.

La copia temporal previa a esta limpieza está en `/tmp/vianthia-before-cleanup.tar.gz`; no se incorpora al sitio ni a la publicación.
