# Fotografías aprobadas

Solo incorporar archivos con permiso de uso, presentación peruana actual confirmada y registro de procedencia. No descargar empaques de tiendas de terceros ni generar imágenes que simulen el envase.

El sistema admite `.webp`, `.avif`, `.jpg`, `.jpeg` o `.png`. Usa un único archivo por nombre, sin extensiones duplicadas:

- `immunocal-original`: fotografía de Immunocal (hero, catálogo, ficha y selector).
- `immunocal-platinum`: fotografía de Immunocal Platinum.
- `immunocal-optimizer`: fotografía de Immunocal Optimizer.
- `immunocal-sport`: fotografía de Immunocal Sport.
- `formula-editorial`: fotografía editorial de preparación/rutina con licencia; no testimonio.
- `consultor-retrato`: retrato profesional real del titular, con permiso.

Productos: ideal 1600 px, vista completa, fondo transparente o neutro, proporción cuadrada, sin texto promocional agregado. Fotografía editorial/retrato: 1600 px, encuadre vertical con margen para recorte. Evitar imágenes con texto médico o promesas incrustadas. Conservar logo, etiquetas y colores reales.

Se cargan automáticamente con `astro:assets`. No editar componentes para reemplazarlas. Los marcadores de desarrollo se ocultan en build; el respaldo público es tipográfico, nunca una caja ficticia. Activar indexación sin las cuatro fotos de producto detiene el build de forma explícita.

Registrar junto a cada entrega: autor/titular, archivo original, URL o documento de origen, licencia o autorización, mercado/presentación, fecha y restricciones. No colocar contratos privados ni datos personales en esta carpeta del repositorio.

## Composición principal recibida

El carrusel utiliza los productos de `src/assets/products` y los fondos de `src/assets/backgrounds`, con variantes WebP y tamaños adaptables. La composición anterior `ExhibiciónProductos.png` se retiró porque ya no se utilizaba.
