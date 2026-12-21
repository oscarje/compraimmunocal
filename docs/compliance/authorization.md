# Autorizaciones y estados de activación

La configuración hace que los estados iniciales fallen de forma cerrada. Todas las variables públicas son visibles en el HTML/JS y nunca deben contener secretos. Son controles de operación, no sustituyen la autorización escrita.

| Función            | Condiciones necesarias                                                                                                    | Inicial                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Indexación         | `PUBLIC_COMMERCIAL_AUTHORIZED=true` + `PUBLIC_INDEXING_ENABLED=true` + dominio real                                       | noindex y X-Robots-Tag; robots permite leer las directivas |
| WhatsApp           | autorización comercial + `PUBLIC_WHATSAPP_ENABLED=true` + `PUBLIC_PRIVACY_APPROVED=true` + nombre + número peruano válido | Botón deshabilitado; no href wa.me                         |
| Canal de consultor | autorización comercial + `PUBLIC_OFFICIAL_STORE_ENABLED=true` + nombre + HTTPS en www.immunotec.com                       | Botón deshabilitado                                        |
| GTM                | `PUBLIC_ANALYTICS_ENABLED=true` + privacidad revisada + GTM válido + consentimiento opcional                              | Ninguna solicitud a GTM                                    |
| GA4 / Clarity      | Lo anterior y permiso de analítica + reglas GTM revisadas                                                                 | Sin etiquetas                                              |
| Meta / Ads         | Lo anterior y permiso de marketing + reglas GTM revisadas                                                                 | Sin etiquetas                                              |
| Formulario         | Aún requiere receptor seguro, contratos y revisión. Las banderas reservadas no lo activan                                 | Fieldset disabled y API 503                                |

No habilitar por inferencia de que un documento corporativo es público. Conservar evidencia fechada de autorización de páginas externas, marca, enlaces, fotografías y campañas. La publicación editorial y la aprobación publicitaria son procesos distintos.

## Revisión de privacidad

Completar identidad/domicilio del responsable y canal para derechos; finalidades; conservación; proveedores y transferencias; obligaciones de banco de datos si corresponden; mecanismo para acceso, rectificación, cancelación y oposición; gestión de incidentes y solicitudes. Contrastar con Ley 29733 y DS 016-2024-JUS y asesoría competente para el tratamiento real. No se declara cumplimiento legal exhaustivo del borrador.

## Revisión comercial y científica

Confirmar etiquetas y registros peruanos, disponibilidad, plan fechado, costos, compras de calificación, cancelación y devoluciones. Atribuir las declaraciones del fabricante. Revisar evidencia por fórmula; excluir tratamiento/prevención/curación, promesas de rendimiento e ingresos garantizados. No hay testimonios, reseñas ni puntuaciones inventados.

## Activos

SVG de producto y molécula creados para este proyecto. Son ilustraciones conceptuales, no fotografías ni reproducciones del empaque. Fontsource distribuye fuentes bajo sus licencias incluidas en cada paquete; conservarlas al desplegar. Faltan fotografías autorizadas de cada producto y una aprobación final de recursos y marca.
