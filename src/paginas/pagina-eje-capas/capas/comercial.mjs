// Lo propio de cada página del eje en la plantilla E (ver ../paginas.mjs).
const F = "sala-de-prensa/fotos/";
const TN = F + "terminales-norte/", VI = F + "vida-para-tierra/", UR = F + "urea/", PL = F + "planta-ingeniero-white/";

export const CAPAS_COMERCIAL = {
  // pila: ajustes por tarjeta, por título. texto: "izquierda" (escritorio) y textoCelular: "arriba" corren el texto;
  // foto y fotoCelular, el encuadre (object-position). En Despachos el silo queda abajo a la derecha, donde va el texto.
  // cards: "slider" arma el slider (bloques/Slider.astro) en lugar de la pila. sliderTexto: "abajo" prueba en celular la
  // variante con cada card como un sólido y el texto debajo de la foto (también ?texto=abajo).
  servicios: { cards: "slider",
    fotos: { "Mezclas a medida": UR + "03.webp", "Despachos a granel": PL + "05.webp", "Embolsado": UR + "05.webp" },
    // El vidrio de la activa tapa la foto de la mitad para abajo: lo importante tiene que quedar arriba.
    encuadre: { "Mezclas a medida": { pos: "50% 20%" }, "Despachos a granel": { pos: "35% 15%", zoom: 1.25 }, "Embolsado": { pos: "40% 0%" } },
    hero: TN + "02.webp", pila: { "Despachos a granel": { texto: "izquierda", textoCelular: "arriba", fotoCelular: "74% 50%" } } },
  "atencion-regional": { hero: VI + "10.webp" },
  "innovacion-y-desarrollo": { hero: VI + "16.webp" },
  agrohub: { hero: VI + "09.webp" },
};
