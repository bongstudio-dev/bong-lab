// Arma la portada de un eje a partir de la plantilla, profertil/portada-eje/index.html, que es también la portada de
// Sostenibilidad. Cambia solo el contenido: el diseño, las animaciones y las medidas son los de la plantilla, así que un
// ajuste ahí llega a todas las portadas. Si la plantilla cambia de forma y un reemplazo no encuentra su lugar, el build
// se frena con el nombre de lo que falta. También se frena si un texto se pasa de su largo.
import fs from "node:fs";
import path from "node:path";
import { FORMAS_CON_FONDO } from "../formas-con-fondo.mjs";
import { listaApilada } from "../piezas.mjs";
import { PORTADAS } from "./contenido.mjs";
export { PORTADAS };

const CARPETA = path.resolve("profertil/portada-eje");
const FLECHA = '<path d="M3 8h10M9 4l4 4-4 4"/>';
// En contenido.mjs, "~" entre dos palabras las deja siempre en la misma línea ("ISO~9001"). Las palabras cortas (de, tu,
// con) no hace falta marcarlas: las junta cortes.js en todos los textos.
const fijar = (v) => typeof v === "string" ? (/^https?:/.test(v) ? v : v.replace(/~/g, "\u00a0"))
  : Array.isArray(v) ? v.map(fijar) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fijar(x)])) : v;
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Íconos de la librería Profertil (Hugeicons) para la lista de la sección clara y las tarjetas con palabras.
const icono = (n) => fs.readFileSync(path.resolve("src/lib/iconos-portadas", `${n}.svg`), "utf8").trim();

// La Forma con fondo que va arriba del título en las fotos a pantalla completa.
function forma(n) {
  const F = FORMAS_CON_FONDO[n]; if (!F) throw new Error(`Portadas de eje: no existe la Forma "${n}".`);
  return `<svg class="pe-fila__forma" viewBox="0 0 452 452" aria-hidden="true"><rect width="452" height="452" rx="146.375"/><g>${F}</g></svg>`;
}

function destino(x, raiz) {
  if (x.e) return ` href="${x.e}" target="_blank" rel="noopener"`;
  return x.r ? ` href="${raiz}${x.r}"` : "";
}

function revisar(p) {
  const largo = (que, t, max) => { if (t.length > max) throw new Error(`Portada ${p.id}: ${que} tiene ${t.length} caracteres y entran ${max}: "${t}"`); };
  largo("el nombre", p.nombre, 30); largo("el título", p.titulo, 40); largo("la bajada", p.bajada.replace(/\*\*/g, ""), 140);
  largo("el título de cifras", p.cifras.titulo, 24); largo("la línea de cifras", p.cifras.linea, 65);
  if (p.cifras.tipo && p.cifras.tipo !== "palabras") throw new Error(`Portada ${p.id}: no existe el tipo de cifras "${p.cifras.tipo}".`);
  p.cifras.datos.forEach((d) => { if (p.cifras.tipo) largo("una palabra", d.n, 13); else largo("una cifra", d.n, 5); largo("una descripción", d.d.replace(/\.$/, ""), 48); });
  // Toda bajada termina en punto. Las descripciones de los números no: completan la cifra.
  const punto = (que, t) => { if (!/[.!?]$/.test(t.replace(/\*\*/g, ""))) throw new Error(`Portada ${p.id}: ${que} tiene que terminar en punto: "${t}"`); };
  punto("la bajada", p.bajada); punto("la línea de cifras", p.cifras.linea); punto("la línea de secciones", p.secciones.linea);
  if (p.clara) punto("la línea de la sección clara", p.clara.linea);
  if (p.cifras.tipo) p.cifras.datos.forEach((d) => punto("la línea de una palabra", d.d));
  largo("el título de secciones", p.secciones.titulo, 24); largo("la línea de secciones", p.secciones.linea, 65);
  p.filas.forEach((f) => { largo("el título de una fila", f.t, 38); largo("el párrafo de una fila", f.p, 260); });
  if (p.clara) { largo("el título de la sección clara", p.clara.titulo, 30); largo("la línea de la sección clara", p.clara.linea, 65); }
  if (p.clara && !["beneficios", "enlaces"].includes(p.clara.variante)) throw new Error(`Portada ${p.id}: la sección clara necesita variante "beneficios" o "enlaces".`);
  if (p.clara && p.clara.variante === "enlaces" && !p.clara.items.some((x) => x.e || x.r)) throw new Error(`Portada ${p.id}: la variante "enlaces" necesita al menos un link.`);
  if (p.fotos && p.fotos !== "paginas") throw new Error(`Portada ${p.id}: no existe el modo de fotos "${p.fotos}".`);
  largo("la frase del cierre", p.cierre.frase, 130); p.cierre.columnas.forEach((c) => largo("el título de una columna", c.t, 30));
}

export function armar(original) {
  const p = fijar(original);
  revisar(p);
  const raiz = "../../", media = `../media/${p.id}/`;
  // Rutas: la portada vive un nivel más adentro que la plantilla. Las fotos son las de su carpeta.
  // Va primero: el contenido que se suma después ya trae sus rutas.
  let html = fs.readFileSync(path.join(CARPETA, "index.html"), "utf8")
    .replace(/\b(href|src|srcset)="([^"]*)"/g, (todo, a, v) => v.includes("media/") ? `${a}="${v.replace(/media\//g, media)}"`
      : /^(\.\.\/|vendor\/)/.test(v) ? `${a}="../${v}"` : todo)
    .replace(/url\(media\/cifras-vidrio\.webp\)/g, `url(${media}cifras-vidrio.webp)`)
    .replace(/new URL\("\.\.\/", location\.href\)/g, 'new URL("../../", location.href)');
  const cambiar = (que, patron, nuevo) => {
    const n = (html.match(new RegExp(patron.source, patron.flags.replace("g", "") + "g")) || []).length;
    if (n !== 1) throw new Error(`Portada ${p.id}: la plantilla tiene ${n} lugares para "${que}" y tiene que haber uno.`);
    html = html.replace(patron, (...a) => (typeof nuevo === "function" ? nuevo(...a) : nuevo));
  };
  const entre = (que, desde, hasta, nuevo) => cambiar(que, new RegExp(`(${desde})[\\s\\S]*?(${hasta})`), (_, a, b) => a + nuevo + b);

  // Cabecera
  cambiar("html", /<html lang="es" data-par="verde" data-eje="sostenibilidad">/, `<html lang="es" data-par="${p.par}" data-eje="${p.seccion}"${p.fotos ? ` data-fotos="${p.fotos}"` : ""}${p.cifras.tipo ? ` data-cifras="${p.cifras.tipo}"` : ""}>`);
  const titulo = `${p.nombre} · Profertil`, descripcion = p.bajada.replace(/\*\*/g, "").replace(/\u00a0/g, " ");
  entre("title", "<title>", "</title>", esc(titulo));
  entre("description", '<meta name="description" content="', '">', esc(descripcion));
  entre("firma", "PROFERTIL · ", "\\n\\n      Hola\\.", `${p.nombre.toUpperCase()}\n      Portada del eje ${p.nombre}, armada con la plantilla de portadas de eje.`);
  entre("contexto", "Desde 2019\\.\\n      ", "\\n", "Prototipo de portada de eje para la web de Profertil.");

  // Hero
  entre("nombre del eje", '<p class="pe-hero__eje pe-espera">', "</p>", esc(p.nombre));
  entre("título", '<h1 class="pe-h1 pe-espera" id="titulo">', "</h1>", esc(p.titulo));
  entre("bajada", '<p class="pe-bajada">', "</p>", esc(p.bajada).replace(/\*\*(.+?)\*\*/, "<strong>$1</strong>"));

  // Cifras
  entre("cifras", '<h2 class="pe-h2" id="t-cifras">', "\\n      </div>", `${esc(p.cifras.titulo)}</h2>\n        <p>${esc(p.cifras.linea)}</p>`);
  entre("datos", '<li class="pe-linea" aria-hidden="true">.*?</li>', "\\n      </ul>", p.cifras.datos.map((d) =>
    `\n        <li class="pe-dato"><i class="pe-dato__punto pe-vidrio" aria-hidden="true"></i><div class="pe-dato__tarjeta pe-vidrio">${p.cifras.tipo ? `<span class="pe-dato__icono" aria-hidden="true">${icono(d.i)}</span><h3 class="pe-dato__n">${esc(d.n)}</h3>`
      : `<figure><strong class="pe-dato__n"${d.fijo ? "" : " data-cuenta"}>${esc(d.n)}</strong></figure>`}<p class="pe-dato__desc">${esc(d.d)}</p></div></li>`).join(""));

  // Filas y sección clara
  entre("secciones", '<h2 class="pe-h2" id="t-secciones">', "\\n    </div>", `${esc(p.secciones.titulo)}</h2>\n      <p>${esc(p.secciones.linea)}</p>`);
  entre("filas", '<ul class="pe-filas">', "\\n    </ul>", p.filas.map((f) =>
    `\n      <li class="pe-fila"><div class="pe-fila__foto"><picture><source media="(max-width: 760px)" srcset="${media}fila-${f.foto}-chica.webp"><img src="${media}fila-${f.foto}.webp" alt="" loading="lazy"${f.foco ? ` style="--foco: ${f.foco}"` : ""}></picture></div><article class="pe-fila__txt" data-vel="1.16">${p.fotos && f.forma ? forma(f.forma) : ""}<h3 class="pe-h3">${esc(f.t)}</h3><p>${esc(f.p)}</p></article></li>`).join(""));
  if (p.clara) {
    const lista = listaApilada({ ...p.clara, id: "t-clara", clase: "pe-clara", claseCab: "pe-cab", claseTitulo: "pe-h2",
      items: p.clara.items.map((x) => ({ icono: icono(x.i), t: x.t, p: x.p, href: x.e || (x.r ? raiz + x.r : ""), externo: !!x.e })) });
    // ancla: el id de la sección, para llegar directo desde el menú (por ejemplo, Clientes a #clientes).
    if (p.clara.ancla) lista.html = lista.html.replace("<section ", `<section id="${esc(p.clara.ancla)}" `);
    cambiar("sección clara", /\n  <section class="pe-cf"/, `\n  ${lista.html.replace(/\n/g, "\n  ")}\n\n  <section class="pe-cf"`);
    cambiar("CSS de la sección clara", /<style>\n\/\* ── Pares de color/, `<style>\n/* Lista apilada, de la librería de componentes */\n${lista.css}\n</style>\n<style>\n/* ── Pares de color`);
  }

  // Cierre
  const cols = p.cierre.columnas;
  entre("frase del cierre", '<h2 class="pe-h2 pe-cf__frase" id="t-cf">', "</h2>", esc(p.cierre.frase));
  entre("lista del cierre", '<nav class="pe-cf__lista"', "\\n    </nav>", ` aria-label="Más de ${esc(p.nombre)}" style="--cf-total: ${cols.length}">` + cols.map((c) => `
      <a class="pe-cf__item"${destino(c, raiz)}>
        <div class="pe-cf__grupo">
          <div class="pe-cf__escena"><div class="pe-cf__forma" data-forma-cierre="${c.forma}"><div class="pe-cf__foto"><img src="${media}cierre-${c.foto}.webp" alt="" loading="lazy"></div></div></div>
          <h3 class="pe-h2">${esc(c.t)}</h3>
          <span class="pf-boton-color">${esc(c.b || "Ver más")}<svg viewBox="0 0 16 16" aria-hidden="true">${FLECHA}</svg></span>
        </div>
      </a>`).join(""));
  if (cols.length === 5) cambiar("cinco columnas", /<nav class="pe-cf__lista"/, '<nav class="pe-cf__lista pe-cf__lista--5"');
  cambiar("cierre simple", /\n  <section class="pe-cierre"[\s\S]*?<\/section>/, "");

  return html;
}
