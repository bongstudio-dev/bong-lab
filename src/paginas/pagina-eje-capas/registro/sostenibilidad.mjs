// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
//   lista/normas-marcas y filas/reconocimientos   Certificaciones, con las marcas de certificación y los logos de los programas.
//   lista/normas       una norma por fila, con su pictograma.
//   lista/normas-compacta   las mismas normas con menos aire entre filas (normas.css + normas-compacta.css).
//   lista/ods          Certificaciones: los Objetivos de Desarrollo Sostenible por nivel, con los íconos oficiales de la ONU.
//   simple             puntos que no necesitan explicación: uno por fila sobre un filete, número y texto.
//   secuencia/etapas   una historia en bloques cortos: el recorrido de Pasos con el año en el lugar del número (usa
//                      pasos.css y suma lo propio del año).
//   filas/pantalla     las cards como Fotos a pantalla completa (modo Como páginas), igual que en las portadas de eje
//                      con data-fotos="paginas": Cuidado ambiental.
// Las cards que llevan a otra página (Comunidad) usan filas/enlaces, registrado en comercial.mjs.
import Normas from "../bloques/Normas.astro";
import normas from "../bloques/normas.css?raw";
import normasCompacta from "../bloques/normas-compacta.css?raw";
import NormasMarcas from "../bloques/NormasMarcas.astro";
import normasMarcas from "../bloques/normas-marcas.css?raw";
import Reconocimientos from "../bloques/Reconocimientos.astro";
import reconocimientos from "../bloques/reconocimientos.css?raw";
import FilasPantalla from "../bloques/FilasPantalla.astro";
import filasPantalla from "../bloques/filas-pantalla.css?raw";
import Ods from "../bloques/Ods.astro";
import ods from "../bloques/ods.css?raw";
import Simple from "../bloques/Simple.astro";
import simple from "../bloques/simple.css?raw";
import Etapas from "../bloques/Etapas.astro";
import etapas from "../bloques/etapas.css?raw";

export const BLOQUES_SOSTENIBILIDAD = [
  { tipo: "lista", variante: "normas", componente: Normas, css: normas },
  { tipo: "lista", variante: "normas-compacta", componente: Normas, css: normas + "\n" + normasCompacta },
  { tipo: "lista", variante: "normas-marcas", componente: NormasMarcas, css: normasMarcas },
  { tipo: "lista", variante: "ods", componente: Ods, css: ods },
  { tipo: "filas", variante: "reconocimientos", componente: Reconocimientos, css: reconocimientos },
  { tipo: "filas", variante: "pantalla", componente: FilasPantalla, css: filasPantalla },
  { tipo: "simple", componente: Simple, css: simple },
  { tipo: "secuencia", variante: "etapas", componente: Etapas, css: etapas },
];
