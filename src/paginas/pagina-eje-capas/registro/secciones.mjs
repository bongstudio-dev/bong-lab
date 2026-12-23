// Las secciones del sitio con el componente Secciones en acordeón de la librería (ver ../bloques.mjs y
// ../bloques/Secciones.astro). Su CSS sale de la librería, con los valores de fábrica.
import Secciones from "../bloques/Secciones.astro";
import { pieza } from "../../../lib/piezas.mjs";

export const BLOQUES_SECCIONES = [{ tipo: "secciones", componente: Secciones, css: pieza("secciones-acordeon").css }];
