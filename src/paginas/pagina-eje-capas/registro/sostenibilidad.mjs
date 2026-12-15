// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
//   simple             puntos que no necesitan explicación: uno por fila sobre un filete, número y texto.
//   secuencia/etapas   una historia en bloques cortos: el recorrido de Pasos con el año en el lugar del número (usa
//                      pasos.css y suma lo propio del año).
// Las cards que llevan a otra página (Comunidad) usan filas/enlaces, registrado en comercial.mjs.
import Simple from "../bloques/Simple.astro";
import simple from "../bloques/simple.css?raw";
import Etapas from "../bloques/Etapas.astro";
import etapas from "../bloques/etapas.css?raw";

export const BLOQUES_SOSTENIBILIDAD = [
  { tipo: "simple", componente: Simple, css: simple },
  { tipo: "secuencia", variante: "etapas", componente: Etapas, css: etapas },
];
