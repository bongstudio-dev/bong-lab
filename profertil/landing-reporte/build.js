/* Arma index.html con los componentes de la librería (../componentes/c/*.js): su CSS y su JS salen de
   ellos, el HTML lo escribo acá con el contenido real del Reporte de Sostenibilidad 2025.
   Uso: node build.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
/* Los componentes se leen de la carpeta de la librería. Mientras la librería se migra a base.css / pf-, se arma contra el commit 32260b1:
   COMPONENTES=<carpeta con formas.js y c/> node build.js */
const D = (process.env.COMPONENTES || path.join(__dirname, "../componentes")).replace(/\/?$/, "/");
global.window = global;
global.Libreria = { lista: [], sumar(c) { this.lista.push(c); } };
["formas.js", "c/sistema.js", "c/cifras.js", "c/pie.js", "c/lista-valores.js", "c/transicion-seccion.js", "c/controles.js"]
  .forEach(f => vm.runInThisContext(fs.readFileSync(D + f, "utf8"), { filename: f }));
const C = id => Libreria.lista.find(c => c.id === id);
const estado = (c, variante) => { const s = {}; if (c.variantes) s.variante = variante || c.variantes[0][0]; (c.controles || []).forEach(k => { if (k !== "---") s[k.id] = k.def; }); return s; };

/* Etiquetas de las tres familias de aspectos: forma del Master sobre el color de la familia. */
SIS.CATEGORIAS.ambiental = { nombre: "Aspectos ambientales", forma: "hoja", f: { bg: "#2D8035", fo: "#5EB53A", tx: "#2D8035" } };
SIS.CATEGORIAS.social = { nombre: "Aspectos sociales", forma: "circulos", f: { bg: "#003DA5", fo: "#4086FF", tx: "#003DA5" } };
SIS.CATEGORIAS.economico = { nombre: "Aspectos económicos y de gobernanza", forma: "grafico", f: { bg: "#EABA2C", fo: "#E57F19", tx: "#E57F19" } };

const { PDF, nb, BLOQUES, CAPS } = require("./datos.js");
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* ---------- Cifras: 3 bloques, uno por familia de la primaria (azul, verde, amarillo) ---------- */
const cifras = BLOQUES.map(b => `
    <section class="dest" aria-labelledby="d-${b.cat}">
      <h3 id="d-${b.cat}">${SIS.etiqueta(b.cat)}</h3>
      <div class="cifras" data-c="cifras" data-variante="color" data-paleta="${b.paleta}" data-comb="secundaria" data-contar="true" style="--cols: 4">
        <div class="cifras__lista">${b.datos.map(d => `
          <article class="cifra">
            <div class="cifra__cab"><span class="cifra__rotulo">${d[0]}</span><span class="cifra__anio">${d[3] || "2025"}</span></div>
            <strong class="cifra__n" data-anim="cifra" data-dur="1400">${nb(d[1])}</strong>
            <p class="cifra__desc">${nb(d[2])}</p>
          </article>`).join("")}
        </div>
      </div>
    </section>`).join("");

/* ---------- Filas que se abren: las cartas y los nueve capítulos ---------- */
const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const filas = (items, tam, acento) => `<div class="lv" data-c="lista-valores" data-variante="filas" data-acento="${acento}" data-regla="true" style="--tam: ${tam}">
    <ol class="lv__filas">
      <span class="lv__barra" aria-hidden="true"></span>${items.map((it, i) => `
      <li class="lv__fila"><span class="lv__num">${String(i + 1).padStart(2, "0")}</span><span class="lv__palabra">${it[0]}</span><div class="lv__abre"><p>${it[1]}<a class="ir" href="${it[2]}">${it[3]}${flecha}</a></p></div></li>`).join("")}
    </ol>
  </div>`;
const cartas = filas([
  ["Marcos Sabelli", "<b>Gerente general.</b> Este es el Reporte de Sostenibilidad número 15 de Profertil. El número impacta: son quince años consecutivos mostrando qué hacemos para cuidar a las comunidades en las que operamos, al medioambiente, al negocio y a la forma de gobierno de nuestra empresa. Pero estas quince ediciones dicen algo más: reflejan una forma coherente de trabajar, alineada con nuestro propósito de cuidar la tierra de forma sostenible.", PDF + "#page=7", "Ver más"],
  ["Ignacio Bosch", "<b>Presidente del Directorio.</b> Nos encontramos en este espacio para presentar la 15.a edición del Reporte de Sostenibilidad de Profertil. En esta oportunidad, me dirijo a ustedes por primera vez como presidente del Directorio, en representación de Adecoagro, con el compromiso de acompañar una gestión cada vez más integrada, responsable y orientada al largo plazo.", PDF + "#page=6", "Ver más"]
], 96, "azul");
const capitulos = filas(CAPS.map(c => [c[0], c[1], PDF + "#page=" + c[2], "Leer capítulo completo"]), 44, "azul");

/* ---------- Botón sobre color (Web/Botón nota) ---------- */
/* La galería muestra el botón dentro de una escena (.boton-nota: fondo azul o foto, 260 px de alto). Acá va solo el botón, .cta. */
const botonNota = (txt, href) => `<a class="cta" href="${href}"><span class="cta__txt">${txt}</span>${flecha}</a>`;

/* ---------- Pie: el del componente, con los capítulos como menú ---------- */
const pie = C("footer"), ps = estado(pie, "institucional");
let pieHtml = pie.html(ps)
  .replace('<footer class="pie" data-c="footer">', '<footer class="pie" data-c="footer" data-variante="institucional" data-fondo="azul">')
  .replace(/<p>Nutrientes para el campo argentino[^<]*<\/p>/, "")
  .replace(/<nav><a href="#">Privacidad[\s\S]*?<\/nav>/, "")
  .replace(/<a class="pie__pill" href="#">Contacto<\/a>/, '<a class="pie__pill" href="https://rs.profertil.com.ar/index.php/reportes-anteriores/">Reportes anteriores</a>')
  .replace(/<div class="pie__cols">[\s\S]*?<\/div>\n  <div class="pie__etica">/, `<div class="pie__cols pie__cols--uno"><div><h3>Capítulos del Reporte 2025</h3><ul>${CAPS.map(c => `<li><a href="${PDF}#page=${c[2]}">${c[0].split(":")[0]}</a></li>`).join("")}</ul></div></div>\n  <div class="pie__etica">`);

/* La barra del sistema trae botones y una lupa que no hace nada: acá el menú navega (son links) y la lupa se omite. */
const barra = SIS.barra([["cartas", "Cartas"], ["destacados", "Destacados 2025"], ["capitulos", "Capítulos"]], "")
  .replace(/<button type="button" data-ir="([^"]+)"( aria-current="page")?>([^<]*)<\/button>/g, '<a href="#$1"$2>$3</a>')
  .replace(/<span class="lupa"[\s\S]*?<\/span>/, "");

const css = [
  SIS.etiquetaCSS, SIS.barraCSS, C("cifras").css(estado(C("cifras"))), C("lista-valores").css(estado(C("lista-valores"), "filas")),
  C("transicion-seccion").css(estado(C("transicion-seccion"), "forma")), C("boton-nota").css(estado(C("boton-nota"), "foto")).split("\n").filter(l => !l.startsWith(".boton-nota")).join("\n"), pie.css(ps)
].join("\n");
/* El JS de la galería asume una sola lista en la página (document.querySelector('.lv')): acá hay dos, así que se corre una vez por lista. */
const jsLista = C("lista-valores").js(estado(C("lista-valores"), "filas"))
  .replace("(function () {\n  var raiz = document.querySelector('.lv');", "document.querySelectorAll('.lv').forEach(function (raiz) {").replace(/\}\)\(\);\s*$/, "});");
const js = [jsLista, C("transicion-seccion").js(estado(C("transicion-seccion"), "forma")), pie.js ? pie.js(ps) : ""].join("\n");

const FORMA_HOJA = "url('data:image/svg+xml," + encodeURIComponent('<svg viewBox="' + FORMAS.hoja.vb + '" xmlns="http://www.w3.org/2000/svg" fill="#000">' + FORMAS.hoja.d + "</svg>").replace(/'/g, "%27") + "')";

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reporte de Sostenibilidad 2025 · Profertil (prueba de librería)</title>
<meta name="description" content="Prueba: la landing del Reporte de Sostenibilidad 2025 armada solo con los componentes de la librería de Profertil. Es un experimento y no debe ser asociado a una versión final.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#003DA5">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../componentes/fuentes/familjen.css">
<link rel="stylesheet" href="../componentes/tokens.css">
<link rel="stylesheet" href="../animadores-texto/animadores.css">
<style>
*,*::before,*::after{box-sizing:border-box}
html{scroll-padding-top:88px}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 var(--f-body);-webkit-font-smoothing:antialiased}
::selection{background:var(--azul);color:var(--tiza)}
:focus-visible{outline:2px solid var(--azul);outline-offset:3px;border-radius:6px}
.top :focus-visible,.hero :focus-visible,.pie :focus-visible{outline-color:var(--tiza)}
img{max-width:100%}
h1,h2,h3{text-wrap:balance}
/* CSS de los componentes (de la galería); lo de abajo, con la misma especificidad, los pisa a propósito */
${css}

/* Hero: foto a pantalla completa, título, bajada y los dos llamados sobre foto */
.saltar{position:fixed;top:8px;left:8px;z-index:100;padding:10px 16px;border-radius:999px;background:var(--tiza);color:var(--azul);font:500 15px/1 var(--f-display);text-decoration:none;transform:translateY(-200%)}
.saltar:focus{transform:none}
a,button{-webkit-tap-highlight-color:rgba(0,61,165,.14)}
.cta,.nav a,.lv__abre a{touch-action:manipulation}
.nav .menu a{padding:7px 14px;border-radius:999px;font-size:.82rem;white-space:nowrap;color:rgba(255,254,239,.9);text-decoration:none;transition:background 200ms ease,color 200ms ease}
.nav .menu a:hover{background:rgba(255,254,239,.16)}
@media (max-width:760px){.nav .menu a{flex:none;padding:7px 10px;font-size:.76rem}}
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:calc(76px + 8vh) clamp(20px,5vw,64px) clamp(32px,7vh,72px);color:var(--tiza);isolation:isolate;overflow:hidden}
.hero picture,.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,rgba(10,30,74,.72),rgba(10,30,74,.1) 65%)}
.hero h1{margin:0;font:500 clamp(44px,8vw,96px)/.98 var(--f-display);letter-spacing:-.04em;max-width:11ch}
.hero p{max-width:34ch;margin:20px 0 0;font-size:clamp(17px,1.6vw,21px);line-height:1.4}
.hero__cta{--alto:48px;--f-d:var(--f-display);display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}

/* Cartas y capítulos: la lista de filas del sistema, con el link de cada fila */
.sec{padding:clamp(72px,12vh,140px) 0}
.sec > h2{margin:0 clamp(20px,5vw,64px) clamp(24px,4vh,48px);font:500 clamp(28px,4vw,48px)/1.05 var(--f-display);letter-spacing:-.03em;color:var(--titulo)}
.lv__abre b{font-weight:500;color:var(--ink)}
.lv__abre a.ir{display:flex;width:max-content;align-items:center;gap:8px;margin-top:14px;color:var(--azul);font:500 15px/1 var(--f-display);text-decoration:none}
.lv__abre a.ir svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform 200ms var(--ease)}
.lv__abre a.ir:hover svg{transform:translateX(3px)}
.lv__abre a.ir:hover{text-decoration:underline;text-underline-offset:4px}
.lv__abre > p{max-width:56ch}
.cap .lv__palabra{white-space:normal}
.previos{margin:0;padding:32px clamp(20px,5vw,64px) 0 clamp(48px,8vw,120px);color:var(--ink-2);font-size:17px}
.previos a{color:var(--azul)}

/* Destacados: tres bloques de cifras */
.destacados{padding:clamp(56px,9vh,110px) clamp(20px,5vw,64px)}
.dest{max-width:1160px;margin:0 auto clamp(48px,8vh,88px)}
.dest h3{margin:0 0 20px;font-weight:inherit}
.dest .etq{--s:32px}
.cifra__n{white-space:nowrap}
.ts h2{font-size:clamp(36px,5.2vw,72px);max-width:16ch}
.ts__a p{max-width:52ch}
.pie__cols--uno{display:block}
.pie__cols--uno ul{display:block;columns:3 220px;column-gap:32px}
.pie__cols--uno li{break-inside:avoid}
@media (max-width:760px){.cap .lv__palabra{font-size:26px}.lv__abre > p{font-size:16px}}
</style>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
${barra}

<main id="contenido">
  <section class="hero">
    <picture><source media="(max-width:760px)" srcset="../novedades/campo-m.webp" width="1200" height="765"><img src="../novedades/campo.webp" alt="" width="2560" height="1632" fetchpriority="high"></picture>
    <h1 data-anim="sube">Reporte de Sostenibilidad 2025</h1>
    <p data-anim="persiana">Informe ambiental, social, de gobernanza e indicadores financieros relevantes.</p>
    <div class="hero__cta">
      ${botonNota("Descargá el Reporte 2025 completo", PDF)}
      ${botonNota("¡Mirá el resumen en el video!", "https://www.youtube.com/watch?v=65HEiq3Fgbo")}
    </div>
  </section>

  <section class="sec" id="cartas" aria-label="Cartas de bienvenida">
    ${cartas}
  </section>

  <section class="ts" data-c="transicion-seccion" data-variante="forma" data-color="azul" id="destacados">
    <div class="ts__tramo" style="height: 320vh"><div class="ts__fijo">
      <div class="ts__a"><h2>Bienvenidos/as a la 15va edición de nuestro Reporte de Sostenibilidad,</h2><p>un documento en el que detallamos todo lo que hicimos en materia ambiental, social, económica y de gobernanza corporativa durante 2025.</p></div>
      <div class="ts__mascara" style="--forma: ${FORMA_HOJA}">
        <div class="ts__b"><img src="../novedades/fotos/demo-3.webp" alt="" width="1200" height="1200" loading="lazy"><h2>Destacados 2025</h2></div>
      </div>
    </div></div>
  </section>

  <div class="destacados">${cifras}
  </div>

  <section class="sec cap" id="capitulos" aria-label="Capítulos del reporte">
    ${capitulos}
    <p class="previos">Accedé a los Reportes de Sostenibilidad anteriores <a href="https://rs.profertil.com.ar/index.php/reportes-anteriores/">acá</a>.</p>
  </section>
</main>

${pieHtml}

<script src="../componentes/formas.js"></script>
<script src="../animadores-texto/animadores.js"></script>
<script>
/* Teclado: enfocar el link de una fila la abre (la lista del sistema solo abre por scroll). */
document.addEventListener('focusin', function (e) {
  var fila = e.target.closest && e.target.closest('.lv__fila'); if (!fila) return;
  [].forEach.call(fila.parentNode.children, function (f) { f.classList && f.classList.toggle('activa', f === fila); });
});
${js}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "index.html"), html);
console.log("index.html", html.length, "bytes");
