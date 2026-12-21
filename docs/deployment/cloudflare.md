# Cloudflare Pages: revisión privada y publicación

Destino: **Cloudflare Pages**, salida estática SSG. No se ha creado ni desplegado un proyecto remoto en esta sesión. No se requieren D1, Firebase, PostgreSQL ni adaptador SSR de Astro para el contenido. `functions/api/leads.ts` es una Pages Function opcional que responde 503; no recibe prospectos.

## Preparar el build

1. Completar `npm install` en un entorno con acceso a npm y Node compatible. La instalación en esta sesión falló por DNS; no hay lockfile. Confirmar la versión estable compatible de Astro 6, ejecutar controles y conservar el lockfile.
2. Ejecutar `npm run validate`, `npm run format:check` y `npm run test:e2e`. Corregir problemas reales antes de publicar.
3. Configurar proyecto Pages con raíz este repositorio, preset Astro, comando `npm run build`, salida `dist`, Node 24 LTS (o versión compatible confirmada).
4. Mantener todas las banderas apagadas en Preview y Production durante revisión. Las variables son de build; cambiarlas exige reconstruir el sitio. No colocar tokens en variables `PUBLIC_`.
5. Configurar `PUBLIC_SITE_URL` con el dominio final HTTPS para canonical y sitemap. La dirección `.example` es un placeholder deliberado y debe sustituirse antes de publicar. No es un dominio existente del propietario.

## Privacidad de la revisión

`noindex`, robots y X-Robots-Tag impiden solicitar indexación, pero **no autentican ni hacen privado el sitio**. Antes de compartir una URL desplegada, protegerla con Cloudflare Access y una política explícita de usuarios/correos permitidos. Proteger tanto el dominio propio como los dominios `pages.dev` y de Preview; comprobar desde una sesión sin autorización que no se obtiene el contenido. Si la configuración del plan no permite proteger un alias, deshabilitar ese acceso o mantener la revisión en local.

La primera revisión puede hacerse localmente en `127.0.0.1:4321`; no se abre a la red. Una publicación pública necesita un cambio deliberado de acceso y autorizaciones, además de banderas de indexación.

## Variables públicas

Ver `.env.example` y [matriz de autorizaciones](../compliance/authorization.md).

- `PUBLIC_SITE_URL`: dominio canónico HTTPS, sin datos ni secretos.
- `PUBLIC_COMMERCIAL_AUTHORIZED`: autorización documentada del sitio/actividad.
- `PUBLIC_INDEXING_ENABLED`: permite indexar solo junto con la anterior.
- `PUBLIC_CONSULTANT_NAME`: identidad visible validada.
- `PUBLIC_WHATSAPP_ENABLED`, `PUBLIC_WHATSAPP_NUMBER`: requieren gates adicionales; número Perú, formato internacional.
- `PUBLIC_OFFICIAL_STORE_ENABLED`, `PUBLIC_OFFICIAL_CONSULTANT_URL`: solo HTTPS `www.immunotec.com` y autorización.
- `PUBLIC_ANALYTICS_ENABLED`, `PUBLIC_GTM_ID`, `PUBLIC_PRIVACY_APPROVED`: activación técnica sujeta a consentimiento.
- `PUBLIC_GOOGLE_SITE_VERIFICATION`: token de verificación, no clave privada.
- `PUBLIC_LEAD_FORM_ENABLED`: reservada; no activa el formulario en este MVP.

GA4 Measurement ID, Meta Pixel ID, Ads IDs/labels y Clarity ID se gestionan en GTM. No hay etiquetas individuales en el código.

## Dominio, HTTPS y SEO

Registrar el dominio autorizado del propietario y asociarlo en Pages. Configurar DNS según indique Cloudflare y validar HTTPS antes de redirecciones. Usar un host canónico y redirigir el alternativo. Cloudflare debe servir `/404.html` con estado 404; no añadir fallback SPA que devuelva index.html para cualquier ruta.

Astro genera `robots.txt`; una integración `astro:build:done` genera `_headers` de acuerdo con las autorizaciones del build. En modo revisión se envía noindex y se permite rastrear el HTML para leer esa directiva; no se genera ni se anuncia un sitemap. La integración oficial se activa con la indexación y limita el sitemap a las rutas vigentes de contenido. Después de autorización e indexación explícita, regenerar y enviar `/sitemap-index.xml` a Search Console. No indexar páginas duplicadas de Preview; restringirlas por acceso y headers.

Los headers incluyen nosniff, frame DENY y política de capacidades. Una CSP estricta con GTM requiere inventario real de destinos y tratamiento de scripts/JSON-LD; no se incluye una política genérica que rompa el consentimiento. Añadir una política probada al habilitar proveedores. Evaluar HSTS tras consolidar dominio/HTTPS.

## Lista antes de liberar acceso público

- Autor legal, datos de consultor, contacto de privacidad y avisos revisados.
- Autorización de Immunotec y licencias de fotografías; etiquetas peruanas y condiciones fechadas.
- Build, tipos, lint, formato, pruebas de lógica, HTML y navegador satisfactorios.
- Revisión real móvil/escritorio, teclado, lectores de pantalla, contraste WCAG y movimiento reducido.
- GTM Preview: cero proveedores sin consentimiento, categorías separadas, retiro, una page_view.
- Sin PII en URLs/eventos; configuraciones automáticas de proveedores revisadas.
- Canal oficial comprobado y CTAs habilitados solo según permisos.
- Formulario sigue inactivo salvo implementación segura y revisión específica.
- URLs canónicas reales, PNG social, sitemap, robots, estado 404 y enlaces correctos.
- Access protege revisión y aliases; acceso público solo mediante decisión deliberada.
- Sin secretos en repositorio; rollback a versión anterior preparado.
