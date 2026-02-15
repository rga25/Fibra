🚀 Reglas de Oro: Proyecto Astro + Mock-Sanity
Para mantener la escalabilidad y facilitar la transición futura a un CMS real, debemos seguir estas directrices estrictamente:

1. Cero Hardcoding

PROHIBIDO escribir textos o URLs de imágenes directamente en el HTML de los componentes (.astro).

Todo contenido debe provenir de una prop data o de un archivo de mock.

Si el texto cambia en el CMS, no deberíamos tener que tocar el código del componente.

2. Patrón de Imágenes

NUNCA uses <img src="/ruta.jpg"> de forma directa.

SIEMPRE utiliza el helper: urlFor(data.image).url().

El componente debe ser agnóstico: no le importa si la imagen es local o remota, el helper se encarga de la lógica.

3. Tipado Estricto (Sanity-Like)

Cada componente debe definir su contrato de datos mediante una interface Props.

Imágenes: No son string, son objetos { asset: ... }.

Textos Ricos: No son string, se definen como PortableTextBlock[].

4. Componentes Atómicos

Diseña cada sección (Hero, Features, Contact) como un bloque independiente.

Cada componente recibe un único objeto de datos.

Esta estructura es vital para mapear los componentes al Page Builder de Sanity posteriormente.

5. Links Dinámicos

Evita rutas estáticas como href="/contacto".

Usa siempre la función helper resolveLink(link).

Esta función debe procesar un objeto de enlace para diferenciar automáticamente entre links internos y externos.

Nota: Seguir estas reglas ahora nos ahorrará semanas de refactorización cuando conectemos la API real de Sanity.
