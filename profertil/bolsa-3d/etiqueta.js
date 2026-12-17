import { ANCHO, ALTO } from "./molde.js";
export { ANCHO, ALTO, FRENTE, FUELLE } from "./molde.js";

const GRIS_FRANJA = "#8f9194";

const QUIMICO = "Fertilizante Químico Granulado";
const COMPUESTO = "Fertilizante Químico Compuesto Granulado";

// Colores de cada línea, tomados de las bolsas actuales.
export const PRODUCTOS = [
  { id: "ug", nombre: "Urea Granulada Argentina", color: "#0b5aa5", logo: "urea", ancho: 1180, sub: "Grado: 46-0-0", estela: true, pie: ["Industria", "Argentina"] },
  { id: "etp", nombre: "eNeTOTAL PLUS", color: "#f2e500", texto: "#3d4a2a", logo: "enetotal", ancho: 760, sub: "Grado: 46-0-0", pie: ["Industria", "Argentina"], pieColor: "#3d4a2a" },
  { id: "proterra", nombre: "Proterra", color: "#4f8128", linea: COMPUESTO, logo: "proterra", ancho: 1160, sub: "Mezcla Física", estela: true, pie: ["Industria", "Argentina"], lateral: "proterra" },
  { id: "proterra-ar", nombre: "Proterra AR", color: "#4f8128", linea: COMPUESTO, logo: "proterra-ar", ancho: 1180, sub: "Mezcla Física", estela: true, pie: ["Industria", "Argentina"], lateral: "proterra" },
  { id: "proterra-ds", nombre: "Proterra DS", color: "#4f8128", linea: COMPUESTO, logo: "proterra-ds", ancho: 1180, sub: "Mezcla Física", estela: true, pie: ["Industria", "Argentina"], lateral: "proterra" },
  { id: "proterra-zn", nombre: "Proterra Zn", color: "#4f8128", linea: COMPUESTO, logo: "proterra-zn", ancho: 1200, sub: "Mezcla Física", estela: true, pie: ["Industria", "Argentina"], lateral: "proterra" },
  { id: "proterra-s", nombre: "Proterra S", color: "#4f8128", linea: COMPUESTO, logo: "proterra-s", ancho: 1200, sub: "Mezcla Física", estela: true, pie: ["Industria", "Argentina"], lateral: "proterra" },
  { id: "fda", nombre: "Fosfato Diamónico", lineas: ["FOSFATO", "DIAMÓNICO"], color: "#1d5c2a", pie: ["Industria", "Argentina"] },
  { id: "map", nombre: "Fosfato Monoamónico", lineas: ["FOSFATO", "MONOAMÓNICO"], color: "#e1251b", pie: ["Industria", "Argentina"] },
  { id: "sps", nombre: "Superfosfato Simple", lineas: ["SUPERFOSFATO", "SIMPLE"], color: "#933a80", pie: ["Industria", "Argentina"] },
  { id: "spt", nombre: "Superfosfato Triple", lineas: ["SUPERFOSFATO", "TRIPLE"], color: "#5b6aaf", pie: ["Industria", "Argentina"] },
  { id: "sa", nombre: "Sulfato de Amonio", lineas: ["SULFATO DE AMONIO"], color: "#0d4f7d", pie: ["Industria", "Argentina"] },
  { id: "sc", nombre: "Sulfato de Calcio", lineas: ["SULFATO DE CALCIO"], color: "#8f861a", pie: ["Industria", "Argentina"] },
  { id: "kcl", nombre: "Cloruro de Potasio", lineas: ["CLORURO DE POTASIO"], color: "#1565b0", franja: GRIS_FRANJA, pie: ["Industria", "Argentina"] },
  { id: "spm", nombre: "Sulfato de Potasio y Magnesio", lineas: ["SULFATO DE POTASIO", "Y MAGNESIO"], color: "#1565b0", franja: GRIS_FRANJA, pie: ["Industria", "Argentina"] },
  { id: "sulfugran", nombre: "Sulfugran", lineas: ["SULFUGRAN"], color: "#1565b0", franja: GRIS_FRANJA, pie: ["Industria", "Argentina"] },
  { id: "zincodur", nombre: "Zincodur", lineas: ["ZINCODUR"], color: "#1565b0", franja: GRIS_FRANJA, pie: ["Industria", "Argentina"] },
];

// Se conserva el repertorio de la plantilla anterior para fuente/textos.py.
// Textos de cada etiqueta, con su peso: 65 es Bold, 75 es Extra Bold.
function textosDe(p) {
  const nombre = p.logo ? [] : (p.lineas || [p.nombre.toUpperCase()]);
  const lateral = p.logo ? [] : [(p.lineas || [p.nombre]).join(" ").toUpperCase()];
  return [
    ["75", p.linea || QUIMICO],
    ...nombre.map(l => ["75", l]),
    ...(p.sub ? [["65", p.sub]] : []),
    ...(p.pie || []).map(l => ["75", l]),
    ...lateral.map(l => ["75", l]),
  ];
}
export const FRASES = [...new Map(PRODUCTOS.flatMap(textosDe).map(f => [f.join("|"), f])).values()];

// Usar siempre el mismo arte que en la ficha. Un lienzo de otro molde
// deformaría los textos y desplazaría los pliegues.
export async function dibujar(canvas, p, base = "./") {
  const img = new Image();
  img.src = base + "etiquetas/" + p.id + ".webp";
  await img.decode();
  if (img.naturalWidth !== ANCHO || img.naturalHeight !== ALTO) throw new Error("Molde incompatible: " + p.id);
  canvas.width = ANCHO;
  canvas.height = ALTO;
  canvas.getContext("2d").drawImage(img, 0, 0);
}
