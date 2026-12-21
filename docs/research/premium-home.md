# Rediseño premium del inicio

Consulta: 2026-11-09. Se conserva la identidad vigente en singular: Consultor independiente de Immunotec. La referencia del encargo al nombre histórico del proyecto no cambia la identidad visible aprobada en los turnos anteriores.

## Referencias consultadas

- [Huel](https://huel.com/): entrada por producto/objetivo, jerarquía directa y exploración comercial corta.
- [AG1](https://drinkag1.com/): foco en la rutina y acceso diferenciado a ciencia, ingredientes y estándares.
- [Thorne](https://www.thorne.com/): mensaje principal breve, áreas temáticas y prueba de calidad separada del catálogo.
- [Ritual](https://ritual.com/): organización por intereses, presentación de líneas y navegación orientada a encontrar un producto.
- [Immunotec Perú](https://www.immunotec.com/es-PE) y [catálogo Perú](https://www.immunotec.com/es-PE/products): consultados; la extracción HTML no incluye las fichas por depender de JavaScript. No se han acreditado fotos autorizadas, precios ni promociones a partir de esta consulta.

Se adoptan principios de jerarquía, ritmo y facilidad de exploración. No se copian fotografías, identidad, textos, cifras ni afirmaciones de estas marcas.

## Nueva dirección

Marfil #F7F8F5, marino #173A52 y verde #258365. Hero asimétrico con área fotográfica; catálogo de cuatro presentaciones; composición editorial; ciencia sobre fondo marino con publicaciones; selector por interés; consultor real; cierre verde. Tipografía legible y espacio entre secciones, sin tarjetas flotantes ni carruseles automáticos.

## Fuentes del texto científico breve

- [Immunotec: Bonded Cysteine](https://www.immunotec.com/page/bonded-cysteine): denominación y descripción de cistina. No se reproducen las afirmaciones de superioridad o de efectos clínicos de su texto comercial.
- [Publicación sobre Immunocal, 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5574309/): contexto de proteínas con cistina y relación con glutatión. Es un estudio in vitro y no acredita efectos clínicos; no se anuncian sus resultados como beneficios para compradores.
- Referencias Lands 1999 y Karelis 2015 ya registradas en `src/content/studies`: la portada identifica estudios de formulaciones de Immunocal, su población y límites sin porcentajes ni extrapolación a Sport/Platinum actuales.

## Recursos pendientes

Solo existe el logotipo proporcionado por el titular. Se eliminaron los cuatro SVG de empaques inventados de todos los componentes y del repositorio. No se han obtenido fotografías con derechos de reutilización verificados. Ver `src/assets/approved/README.md`.

La implementación está preparada para fotografías reales. Su ausencia limita la presentación fotográfica final: el respaldo tipográfico permite revisar composición y recorrido sin simular envases ni inventar personas. El build con indexación habilitada exige las cuatro fotos de producto.

## Datos y permisos pendientes

Nombre público del consultor; retrato real; número de WhatsApp; autorización de contacto y del sitio; URL oficial del consultor y, si existen, URLs específicas de productos; etiquetas y certificaciones peruanas; precio con fecha/fuente y permiso publicitario. No se muestra precio sin esos datos. No se reactivan enlaces comerciales solo por rediseñar.

Privacidad, condiciones de Immunotec para sitio externo y publicidad, derechos fotográficos y contenido local necesitan revisión antes de publicar. No se atribuyen profesiones sanitarias ni se publican testimonios.

## Componentes

Nuevos: `PremiumHero`, `ProductLine`, `FormulaStory`, `ScienceProof`, `ProductFinder`, `ConsultantSection`, `FinalInvitation`, `ProductVisual`, `ContactAction`, `FloatingWhatsApp`. Nuevo `/sobre-mi/`. Actualizados: `Header`, `ProductDropdown`, `ProductCard`, `ProductDetail`, `Footer`, `BaseLayout`, esquemas de contenido y capa analítica. Se mantienen todas las rutas anteriores.

El selector funciona con botones nativos, Enter/Espacio, aria-pressed y región de resultado. No hace diagnósticos ni recoge respuestas personales. Sin JS se ofrece el catálogo completo. El botón flotante solo existe si WhatsApp está autorizado; se oculta cuando aparece el consentimiento o hay un diálogo abierto.
