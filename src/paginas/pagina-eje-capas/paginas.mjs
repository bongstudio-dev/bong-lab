// Páginas que se arman con la plantilla E (capas) y lo propio de cada una en esta plantilla. El texto sale de
// src/lib/paginas-eje/contenido.mjs; acá van las fotos del diseño y los bloques que esta plantilla no muestra.
//
// hero     la foto del encabezado (escritorio y celular), desde /profertil/.
// fotos    la foto de cada tarjeta de un bloque "filas", por título de la tarjeta.
// sin      ids de bloques que esta página no lleva en la plantilla E.
// cierre   las Formas y las fotos de "Seguí explorando": las de las columnas del cierre de la portada del eje.
// formas   la Forma de una columna de "Seguí explorando" distinta a la de la portada, por título (una con más cuerpo).
const M = "pagina-eje-capas/media/";

export const CAPAS = {
  "quienes-somos": {
    hero: M + "hero.webp", heroChica: M + "hero-chica.webp",
    fotos: { "Qué hacemos": M + "que-hacemos.webp", "Hacia dónde vamos": M + "hacia-donde-vamos.webp" },
    sin: ["valores"],
    formas: { "Personas, Cultura y Tecnología": "plantas" },
  },
};
