// Lo propio de cada página del eje en la plantilla E (ver ../paginas.mjs). También Visitas a Planta (Sostenibilidad),
// que se arma con el bloque formulario.
const PL = "sala-de-prensa/fotos/planta-ingeniero-white/";
const M = "pagina-eje-capas/media/";

export const CAPAS_CONTACTO = {
  "visitas-a-planta": {
    hero: M + "visitas-hero.webp", heroChica: M + "visitas-hero-chica.webp",
    // La card lleva varias fotos: se pasan dentro de su marco (carrusel de Filas).
    fotos: { "Qué vas a conocer": [M + "visitas-06.webp", M + "visitas-04.webp", M + "visitas-02.webp", M + "visitas-05.webp", PL + "18.webp"] },
  },
  "contacto-directo": { hero: PL + "04.webp" },
  // Sin hero: lleva el banner y el formulario abre la página. El banner con el campo de Formas de la Sala de prensa, con
  // el Casco (la Forma de la página).
  "solicitar-interferencias": { campo: { forma: "casco", tema: ["casco", "suelo", "industria"] } },
};
