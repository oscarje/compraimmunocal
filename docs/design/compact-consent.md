# Aviso compacto de cookies

Se reemplazó el diálogo central por un recuadro no modal de hasta 380 px, situado en la esquina inferior derecha. En móvil conserva 12 px de margen. No hay fondo oscurecido ni bloqueo de navegación.

La primera vista contiene una frase breve y tres botones con el mismo tamaño: Rechazar, Aceptar y Opciones. Opciones muestra los interruptores de Analítica y Marketing dentro del mismo recuadro, junto a Volver y Guardar preferencias. Las esenciales permanecen activas. Las opcionales comienzan desmarcadas.

Cerrar sin haber decidido guarda únicamente las esenciales. Cerrar después de una elección conserva esa elección. El botón del pie permite reabrir las preferencias. Al retirar permisos previamente concedidos se conserva la recarga que detiene los proveedores cargados. Un error de almacenamiento se muestra dentro del recuadro y no se simula una elección guardada.

Se retiraron los enlaces y páginas independientes de Contacto, Cookies y privacidad y Términos de uso por petición del usuario. Las URLs antiguas redirigen al catálogo o Inicio, sin cadenas de redirecciones. Se retiraron también sus componentes huérfanos y la ruta de contacto del sitemap. Quedan 13 páginas con contenido, de las cuales 12 se destinan a indexación cuando se habilite el dominio.

Referencias de formato consultadas:

- [Cookiebot Swift: formato Compact, esquina inferior y opciones de botones](https://support.cookiebot.com/hc/en-us/articles/4403348431506-Configuration-of-the-Swift-banner-in-the-Cookiebot-Admin).
- [CookieYes: aceptar, rechazar, personalizar y volver a la elección](https://www.cookieyes.com/knowledge-base/cookie-consent/how-does-cookie-consent-work/).

Se reutiliza el consentimiento existente; no se instala Cookiebot ni CookieYes. La referencia es de interacción y presentación, sin declaración de cumplimiento jurídico.

Verificación: el aviso inicial mide 170 px de alto en las vistas revisadas de 320, 390 y 1440 px; las opciones ocupan 241 px. No hay modal ni desbordamiento horizontal. Se comprobó en Chromium que no se pide GTM antes de elegir ni después de rechazar; aceptar solo analítica carga el contenedor una vez, sin duplicar page_view. Retirar permisos y cerrar sin una elección previa conservan las opcionales desactivadas. Las peticiones del proveedor se sustituyeron por un stub durante las pruebas. También pasaron la compilación, la validación de las 13 páginas y la comprobación de 12 rutas de sitemap en una compilación aislada con indexación activa.
