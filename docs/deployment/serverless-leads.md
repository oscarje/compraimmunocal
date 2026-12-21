# Contrato de captación serverless futura

El MVP **no persiste prospectos**. El campo `fieldset` está deshabilitado y `/api/leads` responde 503 sin procesar cuerpos. Las variables reservadas no permiten activar una implementación incompleta.

Para habilitar posteriormente una Cloudflare Pages Function o Worker:

1. Documentar responsable, finalidades, base legal, destinatarios, conservación, canal de derechos y autorización de Immunotec. Consentimiento para responder obligatorio para el flujo propuesto; consentimiento comercial opcional e independiente, nunca preseleccionado.
2. Implementar POST HTTPS, límite pequeño del cuerpo, Content-Type JSON, lista cerrada de campos, longitud y normalización de nombre/ciudad/teléfono Perú, tipos de interés permitidos. No DNI, salud ni finanzas. Limitar CORS al origen propio; comprobar Origin y mecanismos contra solicitudes cruzadas.
3. Protección de abuso con límites del proveedor y Turnstile validado en servidor. No confiar en un token de navegador sin verificación; secretos solo en bindings privados. No poner PII en query, logs, analytics ni mensajes de error.
4. Enviar por servidor a un receptor aprobado (CRM/webhook autorizado) mediante token privado y HTTPS validado. No permitir destinos elegidos por el cliente ni guardar en localStorage. Definir idempotencia y prevención de reenvíos duplicados.
5. Confirmar éxito únicamente después de persistencia/aceptación verificable del receptor. Un 200 de interfaz, clic o inicio de POST no acredita recepción. En errores, mantener la solicitud sin afirmar que se guardó; proteger reintentos.
6. Emitir `generate_lead` con lead_type únicamente después de esa confirmación y con permiso analítico. No enviar contenido del formulario al dataLayer. Calificación y venta se registran por un proceso separado con evidencia.
7. Registrar evidencia de consentimiento fuera de analítica con versión del aviso y fecha, acceso restringido, conservación mínima definida y procedimiento de supresión. Revisar legalidad de datos técnicos adicionales antes de registrarlos.
8. Pruebas de validación, abuso, origen, tamaño, secretos, caída del receptor, idempotencia, consentimientos separados y ausencia de datos personales en logs.

Solo tras implementar y probar estos pasos: conectar un formulario activo, habilitar las variables y actualizar la documentación de privacidad. No hay una base de datos de contenido ni necesidad de incorporarla para esta función.
