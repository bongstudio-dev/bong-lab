// Bloques de las páginas de programas comunitarios (Mesa de Proyectos, y después Creciendo en Comunidad, Educar para
// Transformar y Club de Huertas), para que no se lean como el resto de las páginas de eje (ver ../bloques.mjs).
//   galeria   las fotos del programa en el Carrusel de fotos de la librería (c/carrusel.js), a todo el ancho.
//   hitos     lista de hitos con foto flotante: con mouse, una ventanita con la foto del hito que sigue al cursor y solo
//             cambia de foto al pasar al hito siguiente; con el dedo, la foto del hito que cruza la mitad de la pantalla,
//             en una ventana pegada abajo.
import Galeria from "../bloques/Galeria.astro";
import galeria from "../bloques/galeria.css?raw";
import Hitos from "../bloques/Hitos.astro";
import hitos from "../bloques/hitos.css?raw";
import { GALERIA } from "./carrusel.mjs";

export const BLOQUES_PROGRAMAS = [
  { tipo: "galeria", componente: Galeria, css: GALERIA.css + "\n" + galeria },
  { tipo: "hitos", componente: Hitos, css: hitos },
];
