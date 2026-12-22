# Conectar las estadísticas de la web

La configuración de ImmunoBienestar está preparada para importar y probar en Google Tag Manager. Para recibir datos hay que publicar las etiquetas y desplegar la web con la analítica habilitada.

## Qué podrás consultar

| Pregunta                                         | Dato implementado                                                        | Dónde verlo                             |
| ------------------------------------------------ | ------------------------------------------------------------------------ | --------------------------------------- |
| ¿Qué página se visita más?                       | `page_view`, ruta y tipo de página                                       | GA4: Páginas y pantallas                |
| ¿Qué producto llama más la atención?             | `product_impression`, `select_item`, `view_item` y atención por producto | GA4: Exploraciones y eventos            |
| ¿Qué secciones leen?                             | `section_view`, `section_attention`                                      | GA4: Exploración por `section_id`       |
| ¿Cuánto tiempo permanecen activos?               | `page_attention`, segundos en primer plano con actividad reciente        | GA4: métrica personalizada              |
| ¿Hasta dónde avanzan?                            | `scroll_depth`: 25, 50, 75 y 90 %                                        | GA4: eventos por página                 |
| ¿Qué fotos revisan?                              | `product_gallery_select`, `product_gallery_zoom`                         | GA4: producto y número de imagen        |
| ¿Revisan ingredientes, beneficios o preparación? | `product_detail_open`                                                    | GA4: producto y `detail_id`             |
| ¿Por dónde entran y cómo navegan?                | URL de referencia saneada, UTMs y navegación interna                     | GA4: Adquisición y exploración de rutas |
| ¿Qué genera consultas?                           | `whatsapp_click`, `product_contact_click`, `official_store_click`        | GA4: eventos clave y embudos            |
| ¿Dónde hacen clic y qué problemas encuentran?    | Mapas de calor y grabaciones cuando conectes Clarity                     | Clarity                                 |

GA4 añade sus informes de sesiones, usuarios, dispositivos, navegadores y ubicación aproximada según su configuración. Atención es una estimación de visibilidad y actividad, no seguimiento de ojos ni una prueba de lectura. Las visitas anteriores a la conexión no se recuperan.

## Importación para ImmunoBienestar

El archivo [GTM-K3GTTVRT.json](GTM-K3GTTVRT.json) configura la propiedad G-TQ6SQJ9NSJ. En el contenedor GTM-K3GTTVRT, abre Administrar → Importar contenedor y selecciona un espacio de trabajo nuevo. Elige Combinar y revisa las diferencias antes de confirmar. Si ya hay etiquetas para este flujo, comprueba que no se activen dos veces. La importación sustituye los pasos manuales de creación de variables, activadores y etiquetas de las secciones 2 y 3.

En Vista previa, acepta la analítica y visita dos fichas distintas. Verifica en DebugView una vista por página y un evento whatsapp_click por pulsación. Revisa product_id en el botón de compra de cada ficha. Usa solo whatsapp_click como evento clave de contacto. Publica el contenedor una vez comprobado el resultado.

## 1. Crear GA4

1. Abre [Google Analytics](https://analytics.google.com/), crea una propiedad para esta web y configura zona horaria de Perú.
2. En Administración, crea un **flujo de datos Web** con el dominio final HTTPS. Copia el identificador de medición `G-…`.
3. Para esta integración, desactiva la medición mejorada del flujo. Las páginas, desplazamientos y clics se registran explícitamente; así evitas duplicados y la captura automática de formularios o URLs completas. La medición automática básica de GA4 sigue existiendo.
4. No añadas otro fragmento de Google Analytics al código: Google Tag Manager será el cargador.

Referencia: [configurar una propiedad y un flujo Web](https://support.google.com/analytics/answer/14183469?hl=es).

## 2. Crear Google Tag Manager

En [Tag Manager](https://tagmanager.google.com/), crea una cuenta y un contenedor de tipo **Web**. Copia su identificador `GTM-…`.

En **Variables**, activa la variable integrada `Event`. Después crea variables **de capa de datos, versión 2**, con el nombre `DLV - campo` y el nombre de variable de capa `campo`. Los campos que usará la etiqueta son:

```text
page_location
page_referrer
page_path
page_type
product_id
section_id
placement
attention_seconds
percent_scrolled
detail_id
image_index
destination_path
items
item_list_id
campaign_source
campaign_medium
campaign_name
campaign_content
campaign_term
contact_type
intent
source_section
```

En **Activadores**, crea dos activadores de tipo **Evento personalizado**:

- `Analytics ready`: nombre exacto `analytics_ready`.
- `Eventos de la web`: activa la coincidencia por expresión regular y usa esta lista cerrada:

```regex
^(page_view|view_item_list|select_item|view_item|video_play|business_contact_click|product_impression|page_attention|section_view|section_attention|scroll_depth|product_gallery_select|product_gallery_zoom|product_detail_open|navigation_click|hero_cta_click|hero_slide_select|product_finder_select|contact_intent_click|product_contact_click|official_store_click|whatsapp_click|recruitment_page_view|recruitment_cta_click|business_opportunity_cta_click|business_opportunity_secondary_cta_click)$
```

No envíes `consent_updated`, `analytics_ready` ni `gtm.js` a GA4 como eventos de negocio.

## 3. Crear las dos etiquetas de Google

**Etiqueta 1: Etiqueta de Google**

- ID de etiqueta: el `G-…` de GA4.
- Parámetro de configuración `send_page_view`: valor booleano `false`.
- `page_location`: `{{DLV - page_location}}`.
- `page_referrer`: `{{DLV - page_referrer}}`.
- Añade los cinco parámetros `campaign_source`, `campaign_medium`, `campaign_name`, `campaign_content`, `campaign_term` con sus variables correspondientes si utilizarás campañas UTM.
- Activador: **Analytics ready**.
- Configura la etiqueta para dispararse una vez por página y exige `analytics_storage` en los ajustes adicionales de consentimiento.

**Etiqueta 2: Google Analytics: evento de GA4**

- Identificador de medición: el mismo `G-…`.
- Nombre del evento: `{{Event}}`.
- Parámetros: añade los 22 campos anteriores, con su correspondiente `{{DLV - campo}}`.
- Activador: **Eventos de la web**.
- Exige también `analytics_storage`.

La primera etiqueta configura GA4 y la segunda transmite los eventos de la web. La página se envía exclusivamente como `page_view`; no añadas otro activador All Pages. El evento `analytics_ready` permite iniciar GA4 aunque el usuario haya aceptado marketing primero y analítica después.

Documentación: [Google tag en GTM](https://support.google.com/tagmanager/answer/9442095), [eventos GA4 en GTM](https://support.google.com/tagmanager/answer/13034206?hl=es) y [desactivar la vista automática](https://developers.google.com/analytics/devguides/collection/ga4/reference/config#send_page_view).

## 4. Añadir Clarity para mapas y grabaciones

1. Crea un proyecto con el dominio en [Microsoft Clarity](https://clarity.microsoft.com/).
2. En GTM, crea una etiqueta y busca **Microsoft Clarity - Official** en la galería de plantillas. Introduce el Project ID de Clarity.
3. Para este sitio usa el activador **Analytics ready** y el requisito adicional `analytics_storage`, en lugar del activador All Pages de la receta general de instalación.
4. En Clarity activa Consent Mode y la integración con Google Consent Mode para recibir los estados ya emitidos por el banner. Comprueba que `ad_storage` siga denegado cuando se acepta solo analítica.
5. Configura enmascaramiento estricto para las grabaciones; conserva ocultos campos y cualquier contenido personal. No configures Identify API ni identificadores personales. No uses información personal en las URLs de campañas. Revisa los ajustes de enmascaramiento de parámetros de URL del proveedor antes de registrar URLs que puedan contenerlos.
6. Más adelante puedes vincular el proyecto a GA4 desde Clarity para estudiar los recorridos junto a las grabaciones.

El cargador es solo GTM: no instales otro script de Clarity en Astro. Fuentes: [plantilla oficial en GTM](https://learn.microsoft.com/en-us/clarity/third-party-integrations/google-tag-manager), [consentimiento](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management).

## 5. Configurar el proyecto y publicar

En `.env` local y en las variables de **Production** del alojamiento —por ejemplo Cloudflare Pages— configura:

```dotenv
PUBLIC_SITE_URL=https://immunobienestar.com
PUBLIC_GTM_ID=GTM-K3GTTVRT
PUBLIC_ANALYTICS_ENABLED=true
PUBLIC_PRIVACY_APPROVED=true
```

Los identificadores `G-…` y Clarity se configuran en GTM; el código solo necesita `GTM-…`. El contenedor se carga una sola vez después del consentimiento. No añadas otra instalación de GTM. Mantén apagada la analítica de Preview si no quieres mezclar tus pruebas con las visitas reales.

Comprueba primero las variables con `npm run analytics:check`. Este comando detecta campos pendientes sin mostrar credenciales y no verifica recepción en Google.

Las variables se incorporan durante la compilación: ejecuta un nuevo build y despliega la versión generada. Publica también el contenedor GTM. El cambio del código no publica etiquetas de Google por sí solo. El aviso de cookies debe describir los proveedores que hayas habilitado; no actives categorías publicitarias para poder usar únicamente GA4 y Clarity.

## 6. Preparar los informes

En **Administración → Definiciones personalizadas**, crea dimensiones de **ámbito evento** para `page_type`, `product_id`, `section_id`, `placement`, `detail_id`, `image_index`, `percent_scrolled` y `destination_path`. No hace falta registrar las dimensiones nativas de páginas o de `items`.

Crea la métrica personalizada `attention_seconds`, de ámbito evento y unidad segundos. No uses este campo como `engagement_time_msec`: GA4 ya calcula su interacción nativa y son métricas diferentes.

En **Explorar**, crea estas pestañas:

| Informe               | Filas                        | Filtro                                           | Métricas                                      |
| --------------------- | ---------------------------- | ------------------------------------------------ | --------------------------------------------- |
| Páginas populares     | Ruta de página               | —                                                | Vistas, usuarios, sesiones, interacción media |
| Productos consultados | `product_id`                 | `event_name = view_item`                         | Usuarios y número de eventos                  |
| Atención por producto | `product_id`                 | `event_name = page_attention`; excluir `general` | Suma de `attention_seconds`, usuarios         |
| Secciones atendidas   | Página y `section_id`        | `event_name = section_attention`                 | Suma de `attention_seconds`, usuarios         |
| Profundidad           | Página y `percent_scrolled`  | `event_name = scroll_depth`                      | Usuarios                                      |
| Imágenes revisadas    | `product_id` y `image_index` | Selección o zoom de galería                      | Usuarios y eventos                            |
| Consultas             | `product_id` y `placement`   | `event_name = whatsapp_click`                    | Usuarios y eventos                            |

Para recorridos, usa **Exploración de rutas** empezando en Inicio. Para el embudo: impresión de producto → selección → visita de ficha → clic WhatsApp. No esperes que todos entren por Inicio: admite entradas directas a las fichas.

Marca `whatsapp_click` como evento clave si ese es tu objetivo. `product_contact_click` puede describir el mismo clic: no los sumes como dos contactos. `official_store_click` puede ser otro objetivo separado. Abrir WhatsApp no demuestra mensaje enviado, y no se emiten `purchase` ni `generate_lead` sin confirmación real.

La atención de secciones y tarjetas visibles simultáneamente puede solaparse: no sumes `page_attention` y `section_attention`. En una ficha, usa `page_attention` para comparar tiempo por producto; en Inicio o catálogo, filtra `section_attention` por los productos expuestos. Compara atención con usuarios para no confundir más tráfico con mayor interés por visita.

Para campañas usa enlaces como `/?utm_source=instagram&utm_medium=social&utm_campaign=productos_noviembre`. Solo se admiten identificadores con letras, números, guion y guion bajo, hasta 80 caracteres; no nombres ni datos de clientes. La referencia externa conserva solo el origen, y la referencia interna solo rutas conocidas. Las UTMs se guardan únicamente después de aceptar analítica.

Puedes conectar GA4 a Looker Studio si quieres reunir las tablas en un solo panel. Los datos comienzan a acumularse tras conectar y publicar; las definiciones nuevas y los informes habituales no son instantáneos. Usa Tiempo real y DebugView para la primera comprobación.

Referencias: [Páginas y pantallas](https://support.google.com/analytics/answer/12926732), [dimensiones y métricas personalizadas](https://support.google.com/analytics/answer/14240153?hl=es), [exploración de rutas](https://support.google.com/analytics/answer/9317498?hl=es).

## 7. Comprobar antes de darlo por conectado

En GTM abre **Vista previa** y conecta tu dominio:

1. Sin aceptar cookies: no debe cargarse GTM ni enviarse eventos de la web.
2. Acepta solo analítica: deben dispararse Google y Clarity; no etiquetas publicitarias.
3. Comprueba una sola `page_view` por documento. No confundas los eventos automáticos de GA4 con vistas duplicadas.
4. Deja la pestaña visible 30 segundos: debe aparecer `page_attention`. Cambia de pestaña: ese tiempo oculto no debe sumarse. El contador deja de añadir atención después de 60 segundos sin interacción.
5. Desplázate y verifica hitos de scroll; revisa una ficha, cambia foto, amplíala y abre los acordeones.
6. En GA4 revisa **Tiempo real** y **DebugView**; en Clarity verifica mapas y grabaciones una vez haya sesiones.
7. Retira el permiso desde el pie: el documento se recarga y las nuevas cargas opcionales deben detenerse.

Las señales se muestrean una vez por segundo mientras el documento está activo. Una impresión exige visibilidad suficiente y un segundo acumulado, pero una transición muy rápida entre muestras puede no registrarse. Se deduplica por producto y ubicación en cada documento. Los lotes de atención se envían cada 30 segundos y al ocultar o salir; el navegador puede perder el último lote. Los rechazos de cookies y bloqueadores también reducen la cobertura: ningún panel muestra el 100 % de lo que hacen todos los visitantes.

## Contactos, vídeo y publicidad

- Usa únicamente `whatsapp_click` como conversión de salida. Distingue las consultas con `intent` (product, opportunity o general). Los eventos `product_contact_click` y `business_contact_click` describen el contexto del mismo gesto. Exclúyelos de las conversiones. La ficha emite solo `view_item`.
- `video_play` registra la solicitud de reproducción al activar la miniatura. El navegador o YouTube pueden impedir que comience. No se transmite el título. No instalar un segundo detector automático de vídeo.
- En GTM, condicionar Google Ads y Meta Pixel al permiso de marketing vigente. Para inicializar después de aceptar, usar `consent_updated` con `marketing_allowed` verdadero, una vez por página. Exigir además los permisos de publicidad de Google. El código limita los eventos de interacción a quienes aceptaron analítica. Para reutilizarlos en publicidad deben coexistir ambos permisos.
- Elegir una única vía para contar el contacto en Ads. Si se importa desde GA4, evitar otra conversión directa del mismo clic. En Meta usar Contact, sin compra, precio, coincidencia avanzada ni datos del visitante. No copiar la URL de WhatsApp, mensajes ni consultas del navegador a las etiquetas.
- Validar en vista previa la CSP y el comportamiento de etiquetas reales antes de la activación. La configuración local no incluye identificadores de proveedores. Comprobar que la retirada de cualquier permiso impide nuevos envíos.
