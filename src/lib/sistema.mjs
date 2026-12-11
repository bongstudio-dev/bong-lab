// Lo que comparten todas las páginas del sitio al armarse: rutas, lectura de datos, logos, la transición entre páginas
// y el pie. Todo corre en el build (Node); nada de esto viaja al navegador salvo el HTML que produce.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

// La raíz del repo: Astro corre desde ahí (el código del build se empaqueta en otra carpeta, así que no sirve import.meta.url).
export const RAIZ = process.cwd();
const COMPARTIDO = path.join(RAIZ, "src", "compartido");
const COMP = path.join(RAIZ, "profertil", "componentes");

export const leer = (...p) => fs.readFileSync(path.join(RAIZ, ...p), "utf8");
export const leerJson = (...p) => JSON.parse(leer(...p));
const compartido = (f) => fs.readFileSync(path.join(COMPARTIDO, f), "utf8");

// JSON para meter dentro de un <script>: sin "</" que corte la etiqueta.
export const js = (x) => JSON.stringify(x).replace(/<\//g, "<\\/");

// Los logos oficiales (exportados del Figma Master) como <symbol> para usar con <use href="#...">.
function simbolo(archivo, id) {
  const v = compartido(archivo);
  const vb = /viewBox="([^"]+)"/.exec(v)[1];
  const adentro = v.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "").trim();
  return `<symbol id="${id}" viewBox="${vb}">${adentro}</symbol>`;
}
export const LOGOS = simbolo("logo-blanco.svg", "pf-logo-blanco") + simbolo("simbolo-color.svg", "pf-simbolo");

// Las 18 Formas del sistema y los íconos. Las listas no usan los íconos: van sin ellos.
export function assets({ iconos = false } = {}) {
  const a = JSON.parse(compartido("assets.json"));
  if (!iconos) delete a.iconos;
  return a;
}

// Corre un componente de la librería (profertil/componentes/c/*.js) en Node y devuelve lo que registra.
function componente(archivos) {
  let comp;
  const ctx = { Libreria: { sumar: (c) => { comp = c; } }, console };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of archivos) vm.runInContext(fs.readFileSync(path.join(COMP, f), "utf8"), ctx);
  return comp;
}

// --- Transición entre páginas: el componente "Transiciones de página" de la librería, Persiana con logo animado ---
// Dos variantes: la de Novedades y sus notas (con el panel de ajuste, hoy apagado) y la del resto de las páginas (fija).
// La animación del logo armado se toma del componente, adaptada a las clases de acá.
const TR_COMP = componente(["c/transicion-navegacion.js"]);
const TR_FUENTE = fs.readFileSync(path.join(COMP, "c", "transicion-navegacion.js"), "utf8");
const LOGO_ANIMADO = JSON.parse(/var LOGO_ANIMADO = ("(?:[^"\\]|\\.)*");/.exec(TR_FUENTE)[1]);
const TR_ANIM = (() => {
  const css = TR_COMP.css({});
  return css.slice(css.indexOf("/* Persiana con logo animado"), css.indexOf("/* Fundido"))
    .replaceAll(".pf-tp__velo", ".pf-tr-velo").replaceAll(".pf-entra .pf-la", ".pf-tr-velo.pf-entra .pf-la")
    .replaceAll("var(--color)", "var(--pf-tr-color)").replaceAll("var(--pf-dur)", "var(--pf-tr-dur)");
})();
// Las páginas con transición, para saber en qué links usarla: las de src/pages/profertil/ (una página nueva entra sola) y
// los listados de producto, que salen de [linea].astro.
const LINEAS = leerJson("profertil", "productos", "fuente", "vistas.json").filter((v) => v.tipo === "linea").map((v) => v.ruta);
// Las vistas por cultivo (/productos/<cultivo>/) son el catálogo filtrado, no fichas: entre ellas y la lista no hay persiana.
const CULTIVOS = leerJson("profertil", "productos", "fuente", "vistas.json").filter((v) => v.tipo === "cultivo").map((v) => v.ruta.split("/")[1]);
// Los ejes con páginas internas (/profertil/<eje>/<pagina>/). Se leen del texto del contenido y no con import: contenido.mjs
// importa datos.mjs, que importa este archivo, y el ciclo dejaría leerJson sin definir.
// Las páginas de algunos ejes viven en su propio archivo (contenido/<eje>.mjs): se leen también.
const CONTENIDO_EJE = path.join(RAIZ, "src", "lib", "paginas-eje", "contenido");
const TEXTO_EJES = [leer("src", "lib", "paginas-eje", "contenido.mjs"),
  ...(fs.existsSync(CONTENIDO_EJE) ? fs.readdirSync(CONTENIDO_EJE).filter((f) => f.endsWith(".mjs")).map((f) => fs.readFileSync(path.join(CONTENIDO_EJE, f), "utf8")) : [])].join("\n");
const EJES = [...new Set([...TEXTO_EJES.matchAll(/\beje: "([a-z-]+)"/g)].map((m) => m[1]))];
const PAGINAS = (() => {
  const sin = ["componentes", "buscador"];
  const carpetas = fs.readdirSync(path.join(RAIZ, "src", "pages", "profertil"), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !sin.includes(e.name))
    .flatMap((e) => e.name === "portadas" ? ["portadas/[^/]+"]   // /portadas/ es el comparador
      : e.name === "[eje]" ? EJES : [e.name]);                    // la carpeta de ruta [eje] son los ejes, no su nombre literal
  return [...carpetas, ...LINEAS].join("|").replace(/\//g, "\\/");
})();
export function transicion(variante) {
  const d = `transicion/${variante}`;
  return {
    css: compartido(`${d}/transicion.css`) + "\n" + TR_ANIM,
    cabeza: compartido(`${d}/transicion-cabeza.js`) + "\n" + armar(compartido("transicion/secciones.js"), { __LINEAS__: LINEAS.join("|"), __EJES__: EJES.join("|"), __CULTIVOS__: CULTIVOS.join("|") }),
    js: armar(compartido(`${d}/transicion.js`), { __PAGINAS__: PAGINAS }),
    velo: '<div class="pf-tr-velo" id="pf-tr-velo" aria-hidden="true"><svg class="pf-tr-logo" viewBox="0 0 1458 1021"><use href="#pf-logo-blanco"/></svg>'
      + LOGO_ANIMADO + "</div>\n",
  };
}

// --- Entrada de la página: cómo se arma al llegar a una sección (hoja, tarjeta de cabecera y textos) ---
// hash: en esa página el # de la dirección solo elige una solapa, sin bajar hasta la hoja.
export function entrada({ hash = false } = {}) {
  return { css: compartido("entrada/entrada.css"), js: compartido("entrada/entrada.js"),
    cabeza: armar(compartido("entrada/entrada-cabeza.js"), { __HASH__: hash ? "si" : "no" }) };
}

// --- Cabecera con campo de Formas (Nota, Biblioteca, Hojas de seguridad, Sala de prensa) ---
export const CAMPO = { css: compartido("campo/campo.css"), js: compartido("campo/campo.js") };

// --- Pie del sitio: el componente "Pie de página" de la librería (c/pie.js), Urea que revela con la línea ética ---
// Variante y links salen de profertil/componentes/pie-sitio.js, que comparten las páginas estáticas.
const PIE_COMP = componente(["formas.js", "c/pie.js"]);
const PIE_SITIO = (() => { const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(COMP, "pie-sitio.js"), "utf8"), ctx); return ctx.PIE_SITIO; })();
export const PIE = {
  // raiz: la URL de /profertil/ en el sitio publicado; actual: la de la página, para marcar su link.
  html: (raiz, actual) => PIE_SITIO.html(PIE_COMP, raiz, actual),
  css: PIE_COMP.css(PIE_SITIO.estado),
  // La animación va en un archivo aparte que comparten todas las páginas (pages/profertil/componentes/pie-sitio-anima.js.ts).
  js: PIE_SITIO.js(PIE_COMP),
};

// --- Menú del sitio: profertil/componentes/menu-sitio.js, que comparten la portada de eje y la navegación en dock ---
export const MENU = (() => { const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(COMP, "menu-sitio.js"), "utf8"), ctx); return ctx.MENU_SITIO; })();

// Arma el script de una página: su archivo de src/paginas con los datos puestos en sus marcas (/*__NOMBRE__*/...).
// Si una marca no está, el build se frena: así un cambio en el script no deja una página sin datos.
export function armar(codigo, reemplazos) {
  for (const [marca, valor] of Object.entries(reemplazos)) {
    if (!codigo.includes(marca)) throw new Error("Falta la marca " + marca);
    codigo = codigo.split(marca).join(valor);
  }
  return codigo;
}
