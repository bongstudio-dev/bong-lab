// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
//   filas/enlaces    el bloque azul con un botón en las cards que llevan a algún lado (usa filas.css y suma su botón).
//   fichas/zonas     a quién llamar en cada zona: filas que se abren (las de Desplegables) con las personas adentro.
//   fichas/temas     lo que se atiende igual en todo el país, a la vista (las filas de Contactos); mismo componente y CSS.
//   lista/campanas   una tarjeta con foto por campaña.
//   lista/fotos      la lista de a tres con una foto chica en cada pieza (usa Lista.astro y suma lista-fotos.css).
//   lista/chica      la lista de siempre con la línea en tamaño dato (su regla está en lista-fotos.css).
import FilasEnlaces from "../bloques/FilasEnlaces.astro";
import filasEnlaces from "../bloques/filas-enlaces.css?raw";
import Zonas from "../bloques/Zonas.astro";
import zonas from "../bloques/zonas.css?raw";
import Campanas from "../bloques/Campanas.astro";
import campanas from "../bloques/campanas.css?raw";
import Lista from "../bloques/Lista.astro";
import listaFotos from "../bloques/lista-fotos.css?raw";

export const BLOQUES_COMERCIAL = [
  { tipo: "filas", variante: "enlaces", componente: FilasEnlaces, css: filasEnlaces },
  { tipo: "fichas", variante: "zonas", componente: Zonas, css: zonas },
  { tipo: "fichas", variante: "temas", componente: Zonas, css: "" },
  { tipo: "lista", variante: "campanas", componente: Campanas, css: campanas },
  { tipo: "lista", variante: "fotos", componente: Lista, css: listaFotos },
];
