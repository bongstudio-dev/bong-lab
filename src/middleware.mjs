// Cortes de línea en las páginas de Astro: una palabra corta va junto a la que sigue (profertil/componentes/cortes.js).
// Se aplica acá, al armar cada página, a los títulos y textos de todo el sitio: no hay que acordarse en cada una.
// Lo que no es un texto corrido (pastillas, etiquetas) se deja afuera con data-sin-cortes en su caja.
// Los textos que arma un script en el navegador pasan por CORTES.marcar o CORTES.juntar en ese script.
import vm from "node:vm";
import { leer } from "./lib/sistema.mjs";

const ctx = {}; ctx.window = ctx;
vm.runInNewContext(leer("profertil", "componentes", "cortes.js"), ctx);
const { marcar } = ctx.CORTES;

const TEXTO = new Set(["h1", "h2", "h3", "h4", "p", "li", "dd", "blockquote", "figcaption"]);
const FUERA = new Set(["nav", "button", "svg", "footer", "select", "template", "label"]);
const VACIAS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
// Las portadas de eje parten sus textos en palabras en el navegador y los juntan ahí.
const APARTE = /\/profertil\/(portada-eje|portadas)\//;

export function cortar(html) {
  const ini = html.indexOf("<body"); if (ini < 0) return html;
  const pila = []; let texto = 0, fuera = 0;
  const cuerpo = html.slice(ini).replace(/<!--[\s\S]*?-->|<(script|style|textarea)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w-]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g, (todo, crudo, cierra, nombre) => {
    if (todo.startsWith("<!--") || crudo) return todo;
    if (!nombre) return texto && !fuera ? marcar(todo) : todo;
    const n = nombre.toLowerCase();
    if (VACIAS.has(n) || todo.endsWith("/>")) return todo;
    if (!cierra) { const x = { n, t: TEXTO.has(n), f: FUERA.has(n) || todo.includes("data-sin-cortes") }; pila.push(x); texto += x.t; fuera += x.f; return todo; }
    const i = pila.findLastIndex((x) => x.n === n);
    if (i >= 0) for (const x of pila.splice(i)) { texto -= x.t; fuera -= x.f; }
    return todo;
  });
  return html.slice(0, ini) + cuerpo;
}

// El cursor del sitio (src/compartido/cursor) se suma en línea al final del <head>: no hay que sumarlo en cada página.
// Se lee en cada página para que en local un cambio se vea al recargar. Por ahora es un experimento y va solo en su
// probador; para llevarlo a todo el sitio, CURSOR_EN_TODO_EL_SITIO = true (ver src/compartido/cursor/VARIANTES.md).
const CURSOR_EN_TODO_EL_SITIO = false;
const CURSOR_SOLO = /\/profertil\/cursor\//;
function cursor(html) {
  const i = html.indexOf("</head>"); if (i < 0) return html;
  const css = leer("src", "compartido", "cursor", "cursor.css"), js = leer("src", "compartido", "cursor", "cursor.js");
  return html.slice(0, i) + `<style id="pf-cur-css">\n${css}</style>\n<script>\n${js}</script>\n` + html.slice(i);
}

export async function onRequest(contexto, next) {
  const r = await next();
  if (!(r.headers.get("content-type") || "").includes("text/html")) return r;
  const crudo = await r.text();
  const html = CURSOR_EN_TODO_EL_SITIO || CURSOR_SOLO.test(contexto.url.pathname) ? cursor(crudo) : crudo;
  return new Response(APARTE.test(contexto.url.pathname) ? html : cortar(html), { status: r.status, headers: r.headers });
}
