// Bloque pila (ver ../bloques/Pila.astro): pocas piezas del mismo peso, una tarjeta a pantalla completa por pieza que se
// apilan con el scroll, con un indicador fijo abajo que se llena. Hoy, los servicios de Comercial.
import Pila from "../bloques/Pila.astro";
import pila from "../bloques/pila.css?raw";
import pilaCards from "../bloques/pila-cards.css?raw"; // PRUEBA ?cards=
import slider from "../bloques/slider.css?raw"; // e.cards = "slider"

export const BLOQUES_PILA = [
  { tipo: "pila", componente: Pila, css: pila + "\n" + pilaCards + "\n" + slider },
];
