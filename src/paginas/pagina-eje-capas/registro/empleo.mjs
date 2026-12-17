// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
//   filas-segunda   el bloque de color (filas) cuando ya hubo uno antes en la misma página. Mismo componente que filas;
//                   su CSS repite el bloque con su propia transición Se apila y sigue la alternancia de la página.
import Filas from "../bloques/Filas.astro";
import filasSegunda from "../bloques/filas-segunda.css?raw";

export const BLOQUES_EMPLEO = [
  { tipo: "filas-segunda", componente: Filas, css: filasSegunda },
];
