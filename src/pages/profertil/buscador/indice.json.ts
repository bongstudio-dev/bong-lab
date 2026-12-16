// Índice del buscador de todo el sitio (lo lee profertil/buscador/alcance.js). Se arma en el build con los mismos datos
// que las páginas, así cada ítem lleva a su dirección: biblioteca/<id>/ y novedades/<nota>/.
// Cada grupo es un tipo de contenido; un ítem es [título, url, resumen], con la url relativa a profertil/ (o absoluta si
// va a otro sitio). Las páginas salen del menú del sitio (profertil/componentes/menu-sitio.js): solo las que tienen
// destino, así el buscador nunca lleva a una página que no está. Van primero: son lo que más se busca por nombre.
// Para sumar un tipo nuevo: una función que devuelva sus ítems y una entrada en GRUPOS.
import { leerJson, MENU } from "../../../lib/sistema.mjs";
import { BIB, MSDS, FINANCIERA, GOBIERNO, DEUDA, LEGAJO, PROVEEDORES } from "../../../lib/datos.mjs";
import { catalogo, resumenIndice } from "../../../lib/productos";

const RESUMEN_MAX = 140;
const orden = (f) => (a, b) => { const x = f(a), y = f(b); return x < y ? -1 : x > y ? 1 : 0; };
function corto(s, n = RESUMEN_MAX) {
  s = (s || "").split(/\s+/).filter(Boolean).join(" ");
  if ([...s].length <= n) return s;
  const c = [...s].slice(0, n).join("");
  const i = c.lastIndexOf(" ");
  return (i >= 0 ? c.slice(0, i) : c).replace(/[,.;]+$/, "") + "…";
}

// --- Documentos de la Biblioteca ---
const CATEGORIAS = { cereales: "Cereales", oleaginosas: "Oleaginosas", pasturas: "Pasturas", industriales: "Industriales", msds: "Hojas de seguridad", inversores: "Finanzas", biblioteca: "Biblioteca" };
const documentos = () => [...BIB].sort(orden((d) => d.t.toLowerCase()))
  .map((d) => [d.t, "biblioteca/" + d.id + "/", [CATEGORIAS[d.c] || "", d.y || ""].filter(Boolean).join(" · ")]);

// --- Hojas de seguridad: una por producto, con el mismo nombre que su lista ---
const hojas = () => MSDS.map((d) => [d.t, "biblioteca/" + d.id + "/", "Hoja de seguridad"]).sort(orden((x) => x[0].toLowerCase()));

// --- Balances de Situación financiera, del más reciente al más viejo ---
const balances = () => [...FINANCIERA].sort((a, b) => (a.o < b.o ? 1 : -1))
  .map((d) => [d.t, "biblioteca/" + d.id + "/", d.e.tipo[0] === "anual" ? "Balance anual" : "Balance trimestral"]);

// --- Gobierno societario y Títulos de deuda, en el orden de cada página ---
const gobierno = () => GOBIERNO.map((d) => [d.t, "biblioteca/" + d.id + "/", "Gobierno societario"]);
const TIPO_DEUDA = { prospecto: "Prospecto", calificacion: "Calificación de riesgo", emision: "Emisión de ON" };
const deuda = () => [...DEUDA].sort((a, b) => (a.o < b.o ? -1 : 1))
  .map((d) => [d.t, "biblioteca/" + d.id + "/", TIPO_DEUDA[d.e.tipo[0]]]);

// --- Finanzas: balances, gobierno societario y títulos de deuda, en ese orden (las tres secciones de la página) ---
const inversores = () => [...balances(), ...gobierno(), ...deuda()];

// --- Legajo impositivo, en el orden del legajo ---
const ALCANCE = { legajo: "Legajo impositivo", nacional: "Constancia nacional", provincial: "Constancia provincial" };
const legajo = () => [...LEGAJO].sort((a, b) => (a.o < b.o ? -1 : 1))
  .map((d) => [d.t, "biblioteca/" + d.id + "/", [ALCANCE[d.e.alcance[0]], d.y].filter(Boolean).join(" · ")]);

// --- Documentación para proveedores, en el orden de la página ---
const proveedores = () => [...PROVEEDORES].sort((a, b) => (a.o < b.o ? -1 : 1)).map((d) => [d.t, "biblioteca/" + d.id + "/", "Proveedores"]);

// --- Gacetillas de la Sala de prensa, de la más reciente a la más vieja ---
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const gacetillas = () => [...leerJson("profertil/sala-de-prensa/fuente/prensa.json").gacetillas]
  .sort((a, b) => (a.f < b.f ? 1 : a.f > b.f ? -1 : (b.dia || 0) - (a.dia || 0)))
  .map((d) => [d.t, "biblioteca/" + d.id + "/", (d.tipo === "aviso" ? "Aviso a la comunidad" : "Gacetilla") + " · " + MESES[d.m - 1] + " " + d.y]);

// --- Notas de Novedades, de la más reciente a la más vieja. La sección de WordPress, si la hay, manda sobre el tipo ---
const TIPOS = { institucional: "Institucional", comercial: "Comercial", somos: "Somos Profertil", tecnico: "Artículo técnico", aviso: "Aviso a la comunidad", financiera: "Gacetilla financiera" };
const DESDE_WP = { "comunicacion-institucional": "institucional", "comunicacion-comercial": "comercial", "somos-profertil": "somos" };
const notas = () => [...leerJson("profertil/novedades/fuente/notas.json")].sort((a, b) => ((b.f || "") > (a.f || "") ? 1 : (b.f || "") < (a.f || "") ? -1 : 0))
  .map((n) => {
    const meta = [TIPOS[DESDE_WP[n.s] || n.tp] || "", (n.f || "").slice(0, 4)].filter(Boolean).join(" · ");
    const bajada = corto(n.b || "");
    return [n.t, "novedades/" + n.ar + "/", meta + (bajada ? " · " + bajada : "")];
  });

// --- Páginas del sitio, del menú: los ejes (a su portada), sus páginas y las hijas, y los accesos de utilidad ---
// La portada de cada eje, la misma que usa menu.js.
const PORTADA: Record<string, string> = { empresa: "portada-eje/empresa/", comercial: "portada-eje/comercial/", sostenibilidad: "portada-eje/",
  empleo: "portada-eje/empleo-y-formacion/", finanzas: "portada-eje/finanzas/", proveedores: "portada-eje/proveedores/", novedades: "novedades/" };
function paginas() {
  const items: string[][] = [], vistos = new Set<string>();
  const sumar = (t: string, u: string | undefined, r: string) => {
    const k = t.toLowerCase();
    if (!u || vistos.has(k)) return;
    vistos.add(k); items.push([t, u, r]);
  };
  for (const s of MENU.secciones) {
    sumar(s.nombre, PORTADA[s.id] || s.r, s.breve || "");
    for (const it of s.items || []) {
      sumar(it.n, it.r || it.e, s.nombre + (it.d ? " · " + it.d : ""));
      for (const h of it.h || []) sumar(h.n, h.r || h.e, s.nombre + " · " + it.n);
    }
  }
  for (const u of MENU.utilidad || []) sumar(u.n, u.r || u.e, "");
  return items;
}

// id, nombre del grupo, singular, plural, artículo del plural, lista con la búsqueda aplicada (vacío: el panel muestra todos), ítems
const productos = async () => (await catalogo()).map(p => [p.data.nombre, "productos/" + p.id + "/", [resumenIndice(p), ...p.data.alias.slice(0, 2)].filter(Boolean).join(" · ")]);

type Grupo = [string, string, string, string, string, string, () => string[][] | Promise<string[][]>];
const GRUPOS: Grupo[] = [
  ["paginas", "Páginas", "página", "páginas", "las", "", paginas],
  ["documentos", "Biblioteca", "documento", "documentos", "los", "biblioteca/#q=", documentos],
  ["productos", "Productos", "producto", "productos", "los", "productos/#q=", productos],
  ["hojas", "Hojas de seguridad", "hoja", "hojas", "las", "hojas-de-seguridad/#q=", hojas],
  ["inversores", "Finanzas", "documento", "documentos", "los", "inversores/#q=", inversores],
  ["legajo", "Legajo impositivo", "documento", "documentos", "los", "proveedores/#legajo-impositivo&q=", legajo],
  ["proveedores", "Proveedores", "documento", "documentos", "los", "proveedores/#q=", proveedores],
  ["prensa", "Gacetillas", "gacetilla", "gacetillas", "las", "sala-de-prensa/#gacetillas&q=", gacetillas],
  ["notas", "Notas", "nota", "notas", "las", "novedades/#q=", notas],
];

export async function GET() {
  const grupos = await Promise.all(GRUPOS.map(async ([id, nombre, uno, varios, art, lista, items]) => ({ id, nombre, uno, varios, art, lista, items: await items() })));
  return new Response(JSON.stringify({ v: 1, grupos }), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
