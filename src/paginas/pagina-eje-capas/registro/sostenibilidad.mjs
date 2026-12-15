// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
//   lista/normas y filas/reconocimientos   Certificaciones, con los símbolos de las normas y los logos de los programas.
//   simple             puntos que no necesitan explicación: uno por fila sobre un filete, número y texto.
//   secuencia/etapas   una historia en bloques cortos: el recorrido de Pasos con el año en el lugar del número (usa
//                      pasos.css y suma lo propio del año).
// Las cards que llevan a otra página (Comunidad) usan filas/enlaces, registrado en comercial.mjs.
import Normas from "../bloques/Normas.astro";
import normas from "../bloques/normas.css?raw";
import Reconocimientos from "../bloques/Reconocimientos.astro";
import reconocimientos from "../bloques/reconocimientos.css?raw";
import Simple from "../bloques/Simple.astro";
import simple from "../bloques/simple.css?raw";
import Etapas from "../bloques/Etapas.astro";
import etapas from "../bloques/etapas.css?raw";

export const BLOQUES_SOSTENIBILIDAD = [
  { tipo: "lista", variante: "normas", componente: Normas, css: normas },
  { tipo: "filas", variante: "reconocimientos", componente: Reconocimientos, css: reconocimientos },
  { tipo: "simple", componente: Simple, css: simple },
  { tipo: "secuencia", variante: "etapas", componente: Etapas, css: etapas },
];
