// Contenido de la Home. La estructura sigue la referencia elegida (Haven Foods, de Le:mma Studio): hero enmarcado, tres paneles
// que se apilan, desplegables con foto, foto que se ve a través del título, carrusel, una Forma grande que descubre la foto y notas.
// Los textos salen de lo ya escrito para las portadas de eje y el menú; los que son nuevos van marcados con NUEVO.
import { NOTAS, BIB } from "../../lib/datos.mjs";
import { MENU } from "../../lib/sistema.mjs";
import { sitio } from "../../lib/productos";

export const R = sitio("");
const M = R + "portada-eje/media/";

export const HERO = {
  titulo: ["Vida para", "nuestra tierra"],
  bajada: "Somos la principal empresa argentina de fertilizantes. Damos vida a la tierra para que genere más y mejores alimentos.",
  // De la planta al lote: el orden cuenta el recorrido. foco: qué se conserva al recortar.
  fotos: [
    { f: M + "comercial/hero", foco: "50% 60%" },
    { f: M + "empresa/hero", foco: "50% 50%" },
    { f: M + "empresa/cifras", foco: "50% 50%" },
    { f: M + "empresa/fila-distribucion", foco: "60% 50%" },
    { f: M + "comercial/fila-ensayos", foco: "70% 50%" },
  ],
};

export const PANELES = [
  { ante: "Producción", t: "Del gas natural a la urea", p: "En Ingeniero White transformamos gas natural, agua y aire en amoníaco, y después en urea granulada.", f: M + "empresa/fila-equipo", foco: "71% 50%", r: "empresa/produccion/", b: "Ver cómo producimos" },
  { ante: "Productos", t: "Un producto para cada necesidad", p: "Nitrogenados, fosfatados, azufrados, potásicos y soluciones líquidas. Buscalos por línea, por cultivo o por nutriente.", f: M + "comercial/fila-productos", foco: "50% 50%", r: "productos/", b: "Ver el catálogo" },
  { ante: "Atención regional", t: "Alguien que conoce tu zona", p: "En cada región tenés con quién hablar de ventas, créditos, administración y consultas técnicas.", f: M + "comercial/fila-zona", foco: "62% 50%", r: "comercial/atencion-regional/", b: "Encontrar tu contacto" },
];

const PORTADA = {
  empresa: ["portada-eje/empresa/", M + "empresa/fila-produccion", "50% 50%"],
  comercial: ["portada-eje/comercial/", M + "comercial/fila-dosis", "60% 50%"],
  sostenibilidad: ["portada-eje/", M + "fila-ambiente", "85% 50%"],
  empleo: ["portada-eje/empleo-y-formacion/", M + "empleo-y-formacion/fila-pasantias", "50% 50%"],
  finanzas: ["portada-eje/finanzas/", M + "finanzas/hero", "50% 50%"],
  proveedores: ["portada-eje/proveedores/", M + "proveedores/fila-ingreso", "50% 50%"],
};
export const EJES = {
  titulo: "Todo Profertil, por tema",                                              // NUEVO
  linea: "Elegí por dónde empezar.",                                               // NUEVO
  items: MENU.secciones.filter((s) => PORTADA[s.id]).map((s) => ({ t: s.nombre, p: s.bajada, r: PORTADA[s.id][0], f: PORTADA[s.id][1], foco: PORTADA[s.id][2] })),
};

export const TIERRA = {
  titulo: ["Nutrimos la tierra", "de forma sostenible"],
  foto: M + "fila-reporte", foco: "50% 50%",
  p: "La sostenibilidad orienta nuestro trabajo. Nuestros productos apuntalan el cuidado de uno de los principales recursos del país, el suelo.",
  items: [
    { forma: "sol", t: "Menos impacto en cada tonelada", p: "Hoy el 66% de nuestra producción se abastece con energía renovable.", r: "sostenibilidad/cuidado-ambiental/" },
    { forma: "plantas", t: "Crecemos junto a nuestra comunidad", p: "Sostenemos programas que nacen del diálogo con los vecinos de Bahía Blanca e Ingeniero White.", r: "sostenibilidad/comunidad/" },
    { forma: "escudo", t: "Normas que auditan cada proceso", p: "Sistemas certificados en calidad, ambiente, seguridad y salud ocupacional y energía.", r: "sostenibilidad/certificaciones/" },
  ],
};

const DOCS = [
  ["bt-43-nitrogeno-en-trigo-por-que-es-clave-para-producir-mas-y-mejor", "trigo", "verde"], ["efectos-de-la-fertilizacion-sobre-la-intensidad-del-carbon-del-mani-2011", "suelo", "naranja"], ["aplicacion-foliar-de-nitrogeno-y-azufre-en-soja", "hoja", "azul"],
  ["libreta-tecnica-2", "grafico", "amarillo"], ["balance-de-nutrientes-en-cultivos-forrajeros", "plantas", "verde"], ["nuevo-bt-disponible-como-definir-la-estrategia-de-nitrogeno-en-trigo", "lupa", "azul"],
];
const CAT = { cereales: "Cereales", oleaginosas: "Oleaginosas", pasturas: "Pasturas", biblioteca: "Boletín técnico" };
export const BIBLIOTECA = {
  titulo: "Biblioteca Virtual",
  items: DOCS.map(([id, forma, fam]) => {
    const d = BIB.find((x) => x.id === id);
    if (!d) throw new Error("No está el documento " + id);
    return { t: d.t, c: CAT[d.c] ?? d.c[0].toUpperCase() + d.c.slice(1).replace(/-/g, " "), y: d.y || d.f.slice(0, 4), forma, fam, href: R + "biblioteca/" + encodeURIComponent(d.id) + "/" };
  }),
};

export const CIERRE = {
  ante: "Contacto",
  titulo: "Crezcamos juntos",                                                      // NUEVO
  p: "Contanos qué producís y dónde, y te ponemos en contacto con quien conoce tu zona.",   // NUEVO
  foto: M + "hero", foco: "50% 50%",
  forma: "plantas",   // la Forma marfil que descubre la foto; "capas" también va,
};

const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const NOVEDADES = MENU.secciones.find((s) => s.id === "novedades").notas.map((m) => {
  const ar = m.r.split("/")[1], n = NOTAS.find((x) => x.ar === ar);
  if (!n) throw new Error("No está la nota " + ar);
  const [a, me, d] = n.f.split("-");
  return { t: n.t, tp: n.tp, fecha: `${+d} ${MES[me - 1]} ${a}`, href: R + m.r, img: R + m.f };
});
