# Plan inicial de campañas — sin activación

Mercado: Perú. Moneda de gestión: PEN. Dos objetivos separados: información de producto y consultas sobre actividad comercial independiente. No se han definido presupuestos, tasas de conversión, CPL objetivo ni retorno esperado sin evidencia.

## Condiciones previas

Autorización de Immunotec para página externa, marca y publicidad; etiquetas peruanas; responsable legal y privacidad; canal de contacto permitido; GTM y eventos validados; revisión actual de políticas de cada plataforma. Meta devolvió HTTP 429 durante la consulta: sus reglas y la elegibilidad de este modelo requieren validación antes de cualquier campaña. Una revisión técnica no equivale a aprobación de anuncios.

Fuentes oficiales: [Google Ads, salud](https://support.google.com/adspolicy/answer/176031), [representación engañosa](https://support.google.com/adspolicy/answer/6020955), [Meta, estándares](https://transparency.meta.com/policies/ad-standards/), [Meta, salud y bienestar](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/). Consultadas o intentadas el 2026-11-09; revisar otra vez al publicar.

## Meta Ads

- Línea informativa de producto: anuncios educativos que invitan a conocer ingredientes y fuentes, dirigidos a adultos y solo en ubicaciones/edades elegibles según política vigente. La segmentación no debe inferir enfermedades ni características sensibles.
- Destinos separados: `/productos/immunocal-original/`, `/productos/immunocal-platinum/`, `/productos/immunocal-optimizer/`, `/productos/immunocal-sport/`.
- Oportunidad: `/oportunidad-de-negocio/`, exclusivamente si Meta permite este modelo y la compañía lo autoriza. Describir una actividad comercial independiente, sin vacante, salario, riqueza rápida, viajes garantizados ni imágenes aspiracionales como promesa de resultados. Si la categoría/modelo no es elegible, no lanzar esta campaña ni intentar eludir la revisión.
- No utilizar antes/después, atributos de salud personales, inseguridad corporal, resultados extraordinarios ni testimonios no verificables.
- No activar remarketing sensible ni crear públicos con datos médicos. Evitar audiencias que presupongan condiciones personales.

Meta Pixel se configura únicamente por GTM con permiso de marketing. Desactivar coincidencia avanzada automática y captura automática de campos. No enviar parámetros de salud, formularios ni identificadores personales. Evaluar si incluso el evento o la URL transmite categorías restringidas al proveedor; excluir cuando corresponda. No mapear whatsapp_click a Lead o Purchase. El evento Lead solo se consideraría tras recepción efectiva y autorización del tratamiento.

## Google Ads

- Campañas de búsqueda por intención de información sobre productos, con grupos separados por producto. Revisar elegibilidad para suplementos, marcas, país y requisitos de certificación.
- No ofertar términos con promesas de tratar enfermedades ni redactar anuncios que atribuyan eficacia terapéutica a un suplemento.
- Negativas iniciales para revisar con datos: cura, tratamiento, empleo, sueldo fijo, ganancias garantizadas. Revisar consultas reales sin asumir que toda coincidencia tiene el mismo significado.
- Una campaña de actividad independiente requiere validación de categoría y políticas de negocio. No utilizar la categoría empleo para cambiar su naturaleza.
- Conversiones desde GA4 o Google Ads mediante GTM, con una sola fuente primaria por objetivo para evitar doble contabilización. Los clics son objetivos secundarios. No optimizar a ventas inexistentes.
- Google Consent Mode en configuración básica, sin etiquetas no esenciales antes de elección. Mantener señales de publicidad denegadas si solo se autorizó analítica.

## Borradores de mensaje para revisión, NO aprobados

Producto: “Conoce la formulación de Immunocal. Revisa información y fuentes antes de elegir.”

Oportunidad: “Conoce cómo funciona la consultoría independiente. Revisa condiciones, responsabilidades y costos por confirmar.”

No se consideran textos autorizados para uso público o anuncios. Revisar producto, mercado, elegibilidad, recursos gráficos y landing exacta antes de aprobación escrita.

## UTM

Convención de identificadores sin espacios, nombres, teléfonos, correos ni información de salud:

```text
?utm_source=google&utm_medium=cpc&utm_campaign=pe_original_informacion&utm_content=texto_a&utm_term=producto_original
?utm_source=meta&utm_medium=paid_social&utm_campaign=pe_consultoria_informacion&utm_content=educativo_a
```

Estos parámetros son para landings propias. No se añaden a URLs de Immunotec o wa.me. El navegador solo los conserva después del consentimiento analítico. No copiar datos de formularios a parámetros.

## Métricas y evaluación

Revisar impresiones, clics, CTR, costo, sesiones con permiso, view_item, salidas a canales autorizados e interés en consultoría. Las solicitudes y el CPL se habilitan cuando exista un receptor real. Las ventas requieren evidencia externa y deduplicación.

Definir presupuesto de prueba y umbrales después de acordar costo aceptable, capacidad de atención y permisos. Evaluar calidad con solicitudes reales, no solo clics. Pausar ante errores de medición, incoherencia anuncio/landing, consultas irrelevantes o reclamaciones. La tasa de usuarios medidos depende del consentimiento y de bloqueadores; no equivale al total de visitantes.

## Verificación de dominio y proveedores

Verificar dominio en Meta Business y Google Search Console por DNS o método permitido. Search Console admite `PUBLIC_GOOGLE_SITE_VERIFICATION`; DNS es preferible para propiedad de dominio. Confirmar la configuración vigente de eventos y dominios en Meta antes de activar. Clarity se configura como analítica vía GTM, con enmascaramiento estricto y exclusión de formularios/datos sensibles; revisar su captura de URL y contenido antes de habilitarlo.
