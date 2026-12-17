// El Carrusel de fotos de la librería (c/carrusel.js), tal como está allá, con sus valores de fábrica, para el bloque
// galeria. Va aparte de programas.mjs para que Galeria.astro lo lea sin importar el registro que la importa a ella.
// Su CSS va en la página con el de los bloques; su JS, una vez por galería. Hoy hay una galería por página: con dos, el
// JS del carrusel arrancaría las dos dos veces.
import { pieza } from "../../../lib/piezas.mjs";
export const GALERIA = pieza("carrusel-fotos", { pastilla: "Arrastrá" });
