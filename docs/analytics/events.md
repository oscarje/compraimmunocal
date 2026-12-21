# Medición de páginas, productos y atención

La guía vigente de instalación, GTM, GA4, Clarity e informes está en [connection.md](connection.md).

Implementación: `src/lib/analytics/client.ts`, `core.ts` y `engagement.ts`. El estado inicial sigue desactivado hasta configurar el contenedor y las banderas del proyecto. No se instalaron proveedores ni se publicaron cuentas remotas en esta sesión.

| Evento                 | Disparador                                    | Parámetros específicos                                       |
| ---------------------- | --------------------------------------------- | ------------------------------------------------------------ |
| page_view              | Una vez por documento tras aceptar analítica  | page_type, page_path                                         |
| view_item              | Primera visita autorizada a la ficha          | items                                                        |
| view_product           | La misma visita, para análisis por producto   | product_slug y product_id común                              |
| view_item_list         | Tarjeta de producto realmente visible         | item_list_id, items                                          |
| product_impression     | Producto visible en hero o listado            | product_id, placement                                        |
| select_item            | Clic en tarjeta o menú de producto            | item_list_id, items                                          |
| page_attention         | Lote de segundos activos de página            | attention_seconds                                            |
| section_view           | Sección visible el tiempo mínimo              | section_id                                                   |
| section_attention      | Lote de atención de sección o producto        | section_id, product_id cuando corresponde, attention_seconds |
| scroll_depth           | 25, 50, 75 o 90 % una vez                     | percent_scrolled                                             |
| product_gallery_select | Cambio de foto por interacción                | image_index                                                  |
| product_gallery_zoom   | Apertura de ampliación                        | image_index                                                  |
| product_detail_open    | Apertura explícita de acordeón                | detail_id: ingredients, benefits, preparation                |
| navigation_click       | Navegación interna sin otro evento específico | destination_path, placement                                  |
| hero_cta_click         | CTA del carrusel                              | product_id, placement                                        |
| hero_slide_select      | Selección manual de campaña                   | slide_id, product_id, method                                 |
| whatsapp_click         | Salida real hacia WhatsApp                    | product_id, source_section, contact_type, intent             |
| product_contact_click  | El mismo clic cuando es de producto           | product_id, placement                                        |
| official_store_click   | Salida al canal oficial                       | product_id, placement                                        |
| recruitment_page_view  | Página de oportunidad                         | page_path                                                    |
| recruitment_cta_click  | CTA de oportunidad                            | placement                                                    |

Se conservan los emisores compatibles `product_finder_select`, `contact_intent_click`, `business_opportunity_cta_click` y `business_opportunity_secondary_cta_click`. No se emiten ventas ni leads ficticios.

Cada evento lleva ruta, ubicación y referencia saneadas, tipo de página, producto de la ficha cuando corresponde, y atribución UTM autorizada. Los parámetros de sección y atención se restablecen para no heredar valores del evento anterior. No se recopilan textos de formularios, teclas, coordenadas del puntero, correos, teléfonos ni mensajes.

`analytics_ready`, `consent_updated` y `consented_container_load` son señales técnicas para GTM, excluidas de los informes de negocio. GA4 y Clarity se activan con `analytics_ready` y el permiso `analytics_storage`; marketing por sí solo no autoriza estadísticas. Al retirar el permiso se detienen los contadores y el banner recarga para terminar los proveedores cargados.

La atención se limita al documento visible y enfocado, con actividad durante los últimos 60 segundos; no equivale a lectura demostrada. Las secciones simultáneas pueden solaparse. Las impresiones se deduplican por producto y ubicación por documento. El muestreo, el rechazo de consentimiento, bloqueadores y la salida del navegador pueden producir pérdida de datos.

## Comprobaciones locales

La compilación y la validación de las 16 páginas con contenido pasaron. Las pruebas de lógica cubren consentimiento, activación posterior a permiso de marketing, limpieza de referencias y UTMs, deduplicación de impresiones, profundidad de scroll y exclusión de tiempo en pestañas ocultas o inactivas. El script propio de analítica pesa aproximadamente 3,2 KB comprimido con gzip, sin incluir las etiquetas externas que configure el contenedor.

Las pruebas de navegador no pudieron iniciar su servidor en el entorno restringido. La recepción real en GA4 y Clarity requiere identificadores válidos, publicación del contenedor y comprobación en Preview/DebugView. `npm run analytics:check` informa de las variables que falten y no sustituye esa verificación.
