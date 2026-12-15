/* Versión 2 de la landing del Reporte 2025: más editorial. Bloques de color a pantalla completa con las Formas del sistema,
   cartas en "palabras fijas", capítulos con índice al costado y el pie "Vida para nuestra tierra".
   Uso: COMPONENTES=<carpeta con formas.js y c/> node build-v2.js   (genera v2.html) */
const fs = require("fs"), vm = require("vm"), path = require("path");
const D = (process.env.COMPONENTES || path.join(__dirname, "../componentes")).replace(/\/?$/, "/");
global.window = global;
global.Libreria = { lista: [], sumar(c) { this.lista.push(c); } };
["formas.js", "c/sistema.js", "c/cifras.js", "c/pie.js", "c/lista-valores.js", "c/transicion-seccion.js", "c/controles.js"]
  .forEach(f => vm.runInThisContext(fs.readFileSync(D + f, "utf8"), { filename: f }));
const { PDF, nb, BLOQUES, CAPS } = require("./datos.js");
const C = id => Libreria.lista.find(c => c.id === id);
const estado = (c, variante) => { const s = {}; if (c.variantes) s.variante = variante || c.variantes[0][0]; (c.controles || []).forEach(k => { if (k !== "---") s[k.id] = k.def; }); return s; };
const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const botonNota = (txt, href) => `<a class="cta" href="${href}"><span class="cta__txt">${txt}</span>${flecha}</a>`;
const forma = (n, cls) => `<svg class="${cls}" viewBox="${FORMAS[n].vb}" fill="currentColor" aria-hidden="true">${FORMAS[n].d}</svg>`;
const formaUrl = n => "url('data:image/svg+xml," + encodeURIComponent(`<svg viewBox="${FORMAS[n].vb}" xmlns="http://www.w3.org/2000/svg" fill="#000">${FORMAS[n].d}</svg>`).replace(/'/g, "%27") + "')";

/* Etiqueta para el hero: sobre azul, la secundaria Azul + Celeste (fondo del badge y forma cruzados). */
SIS.CATEGORIAS.reporte = { nombre: "Reporte 2025", forma: "trigo", f: { bg: "#4086FF", fo: "#003DA5", tx: "#003DA5" } };

/* ---------- Hero ---------- */
const hero = `
  <section class="hero">
    <div class="hero__texto">
      ${SIS.etiqueta("reporte", "15.ª edición")}
      <h1 data-anim="sube">Reporte de Sostenibilidad 2025</h1>
      <p data-anim="persiana">Informe ambiental, social, de gobernanza e indicadores financieros relevantes.</p>
      <div class="hero__cta">${botonNota("Descargá el Reporte 2025 completo", PDF)}${botonNota("¡Mirá el resumen en el video!", "https://www.youtube.com/watch?v=65HEiq3Fgbo")}</div>
    </div>
    <div class="hero__arte" aria-hidden="true">
      ${forma("hoja", "hero__atras")}
      <div class="hero__foto" style="--forma: ${formaUrl("flor")}"><img src="../novedades/campo-m.webp" alt="" width="1200" height="765" fetchpriority="high"></div>
    </div>
  </section>`;

/* ---------- Cartas: palabras fijas ---------- */
const lv = C("lista-valores"), lvp = estado(lv, "palabras");
const CARTAS = [
  ["Marcos Sabelli", "Gerente general", "Este es el Reporte de Sostenibilidad número 15 de Profertil. El número impacta: son quince años consecutivos mostrando qué hacemos para cuidar a las comunidades en las que operamos, al medioambiente, al negocio y a la forma de gobierno de nuestra empresa.", 7],
  ["Ignacio Bosch", "Presidente del Directorio", "Nos encontramos en este espacio para presentar la 15.a edición del Reporte de Sostenibilidad de Profertil. En esta oportunidad, me dirijo a ustedes por primera vez como presidente del Directorio, en representación de Adecoagro, con el compromiso de acompañar una gestión cada vez más integrada, responsable y orientada al largo plazo.", 6]
];
const cartas = lv.html(lvp)
  .replace('<section class="lv" data-c="lista-valores">', '<section class="lv" data-c="lista-valores" data-variante="palabras" data-acento="azul" data-regla="true" style="--tam: 96">')
  .replace(/<div class="lv__intro">[\s\S]*?<\/div>\n/, "").replace(/<div class="lv__fin">[\s\S]*?<\/div>\n/, "")
  .replace(/height: \d+vh/, "height: 280vh")
  .replace(/<ol>[\s\S]*?<\/ol>/, "<ol>" + CARTAS.map((c, i) => `<li class="lv__palabra${i ? "" : " activa"}">${c[0]}</li>`).join("") + "</ol>")
  .replace(/<div class="lv__textos">[\s\S]*?<\/div>\n/, '<div class="lv__textos">' + CARTAS.map((c, i) => `<p${i ? "" : ' class="activa"'}><b>${c[1]}</b><br>${c[2]}<a class="ir" href="${PDF}#page=${c[3]}">Leer la carta completa${flecha}</a></p>`).join("") + "</div>\n");

/* ---------- Intro: transición por una forma ---------- */
const intro = `
  <section class="ts" data-c="transicion-seccion" data-variante="forma" data-color="azul">
    <div class="ts__tramo" style="height: 320vh"><div class="ts__fijo">
      <div class="ts__a"><h2>Bienvenidos/as a la 15va edición de nuestro Reporte de Sostenibilidad,</h2><p>un documento en el que detallamos todo lo que hicimos en materia ambiental, social, económica y de gobernanza corporativa durante 2025.</p></div>
      <div class="ts__mascara" style="--forma: ${formaUrl("hoja")}">
        <div class="ts__b"><img src="../novedades/fotos/demo-3.webp" alt="" width="1200" height="1200" loading="lazy"><h2>Destacados 2025</h2></div>
      </div>
    </div></div>
  </section>`;

/* ---------- Destacados: un bloque de color por aspecto, con su Forma ---------- */
const BLOQ = { ambiental: ["verde", "Aspectos ambientales", "hoja"], social: ["azul", "Aspectos sociales", "circulos"], economico: ["amarillo", "Aspectos económicos y de gobernanza", "grafico"] };
const destacados = BLOQUES.map(b => `
  <section class="dest dest--${BLOQ[b.cat][0]}" aria-labelledby="d-${b.cat}">
    ${forma(BLOQ[b.cat][2], "dest__forma")}
    <h2 id="d-${b.cat}">${BLOQ[b.cat][1]}</h2>
    <div class="cifras" data-c="cifras" data-variante="tarjeta" data-paleta="${b.paleta}" data-comb="secundaria" style="--cols: 4">
      <div class="cifras__lista">${b.datos.map(d => `
        <article class="cifra">
          <div class="cifra__cab"><span class="cifra__rotulo">${d[0]}</span><span class="cifra__anio">${d[3] || "2025"}</span></div>
          <strong class="cifra__n" data-anim="cifra" data-dur="1400">${nb(d[1])}</strong>
          <p class="cifra__desc">${nb(d[2])}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>`).join('\n  <div class="pila__aire" aria-hidden="true"></div>') + '\n  <div class="pila__aire" aria-hidden="true"></div>';

/* ---------- Capítulos: índice al costado, cada uno con su Forma ---------- */
const ARTE = [["amarillo", "naranja", "estrella"], ["azul", "celeste", "industria"], ["verde", "verde-claro", "capas"], ["verde", "verde-claro", "hoja"], ["amarillo", "naranja", "casco"],
  ["azul", "celeste", "circulos"], ["terra", "naranja", "escudo"], ["amarillo", "naranja", "grafico"], ["azul", "celeste", "lupa"]];
const capitulos = `<div class="lv" data-c="lista-valores" data-variante="columna" data-acento="azul" data-regla="true" style="--tam: 52">
    <div class="lv__dos">
      <nav class="lv__indice" aria-label="Capítulos"><ol><span class="lv__marca" aria-hidden="true"></span>${CAPS.map((c, i) => `<li${i ? "" : ' class="activa"'}>${c[0].split(":")[0]}</li>`).join("")}</ol></nav>
      <div>${CAPS.map((c, i) => `
        <article class="lv__bloque"><h3 class="lv__palabra" style="margin:0">${c[0]}</h3><p>${c[1]}</p>
          <a class="ir" href="${PDF}#page=${c[2]}">Leer capítulo completo${flecha}</a>
          <div class="cap-arte" style="--g-bg: var(--${ARTE[i][0]}); --g-fo: var(--${ARTE[i][1]})" aria-hidden="true">${forma(ARTE[i][2], "")}</div></article>`).join("")}
      </div>
    </div>
  </div>
  <p class="previos">Accedé a los Reportes de Sostenibilidad anteriores <a href="https://rs.profertil.com.ar/index.php/reportes-anteriores/">acá</a>.</p>`;

/* ---------- Pie: Vida para nuestra tierra ---------- */
const pie = C("footer"), pst = estado(pie, "vida");
const pieHtml = pie.html(pst)
  .replace('<footer class="pie" data-c="footer">', '<footer class="pie" data-c="footer" data-variante="vida" data-fondo="azul">')
  .replace(/<nav><a href="#">Privacidad[\s\S]*?<\/nav>/, "")
  .replace(/<div class="pie__cols">[\s\S]*?<\/div>\n  <\/div>/, `<div class="pie__cols pie__cols--uno"><div><h3>Capítulos del Reporte 2025</h3><ul>${CAPS.map(c => `<li><a href="${PDF}#page=${c[2]}">${c[0].split(":")[0]}</a></li>`).join("")}</ul></div></div>`);

const barra = SIS.barra([["cartas", "Cartas"], ["destacados", "Destacados 2025"], ["capitulos", "Capítulos"]], "")
  .replace(/<button type="button" data-ir="([^"]+)"( aria-current="page")?>([^<]*)<\/button>/g, '<a href="#$1"$2>$3</a>')
  .replace(/<span class="lupa"[\s\S]*?<\/span>/, "");

const css = [SIS.etiquetaCSS, SIS.barraCSS, C("cifras").css(estado(C("cifras"))), lv.css(lvp), C("transicion-seccion").css(estado(C("transicion-seccion"), "forma")),
  C("boton-nota").css(estado(C("boton-nota"), "foto")).split("\n").filter(l => !l.startsWith(".boton-nota")).join("\n"), pie.css(pst)].join("\n");
/* El JS de la galería asume una sola instancia (document.querySelector): acá hay dos listas, así que se corre una vez por lista. */
const jsLista = lv.js(lvp).replace("(function () {\n  var raiz = document.querySelector('.lv');", "document.querySelectorAll('.lv').forEach(function (raiz) {").replace(/\}\)\(\);\s*$/, "});");
const jsPila = `(function () {
  var ps = [].slice.call(document.querySelectorAll('.pila > .dest, .pila > .cap')), pedido = false;
  if (!ps.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function lim(x) { return Math.min(1, Math.max(0, x)); }
  // --qe: cuánto entró el bloque (0 asoma abajo, 1 ya está). --q: cuánto lo tapó el siguiente.
  function tic() {
    pedido = false; var H = innerHeight;
    ps.forEach(function (p, i) {
      if (i) p.style.setProperty('--qe', lim(1 - p.getBoundingClientRect().top / H).toFixed(4));
      var n = ps[i + 1]; if (n && p.classList.contains('dest')) p.style.setProperty('--q', lim(1 - n.getBoundingClientRect().top / H).toFixed(4));
    });
  }
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(tic); } }, { passive: true });
  addEventListener('resize', tic); tic();
})();`;
const js = [jsLista, jsPila, C("transicion-seccion").js(estado(C("transicion-seccion"), "forma")), pie.js(pst)].join("\n");

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reporte de Sostenibilidad 2025 · Profertil (prueba de librería, v2)</title>
<meta name="description" content="Prueba: la landing del Reporte de Sostenibilidad 2025 armada con los componentes de la librería de Profertil, versión 2. Es un experimento y no debe ser asociado a una versión final.">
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
.top :focus-visible,.hero :focus-visible,.dest--verde :focus-visible,.dest--azul :focus-visible,.pie :focus-visible{outline-color:var(--tiza)}
a,button{-webkit-tap-highlight-color:rgba(0,61,165,.14)}
.cta,.nav a,.lv a{touch-action:manipulation}
img{max-width:100%}
h1,h2,h3{text-wrap:balance}
${css}
/* ---- página ---- */
.saltar{position:fixed;top:8px;left:8px;z-index:100;padding:10px 16px;border-radius:999px;background:var(--tiza);color:var(--azul);font:500 15px/1 var(--f-display);text-decoration:none;transform:translateY(-200%)}
.saltar:focus{transform:none}
.nav .menu a{padding:7px 14px;border-radius:999px;font-size:.82rem;white-space:nowrap;color:rgba(255,254,239,.9);text-decoration:none;transition:background 200ms ease,color 200ms ease}
.nav .menu a:hover{background:rgba(255,254,239,.16)}
@media (max-width:760px){.nav .menu a{flex:none;padding:7px 10px;font-size:.76rem}}

/* Hero: bloque azul; la foto adentro de la Forma Flor, con una Hoja celeste detrás */
.hero{position:relative;min-height:100svh;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:center;gap:clamp(24px,4vw,64px);padding:calc(76px + 6vh) clamp(20px,5vw,64px) 6vh;background:var(--azul);color:var(--tiza);overflow:hidden}
.hero__texto{display:flex;flex-direction:column;align-items:flex-start}
.hero .etq{--s:32px}
.hero h1{margin:28px 0 0;font:500 clamp(44px,7.4vw,96px)/.98 var(--f-display);letter-spacing:-.04em;max-width:10ch}
.hero p{max-width:34ch;margin:24px 0 0;font-size:clamp(17px,1.6vw,21px);line-height:1.4}
.hero__cta{--alto:48px;--f-d:var(--f-display);display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.hero__arte{position:relative;justify-self:end;width:min(100%,76svh);aspect-ratio:269/279}
.hero__atras{position:absolute;left:-14%;top:-8%;width:62%;color:var(--celeste)}
.hero__foto{position:absolute;inset:0;-webkit-mask:var(--forma) center/contain no-repeat;mask:var(--forma) center/contain no-repeat}
.hero__foto img{width:100%;height:100%;object-fit:cover}
@media (max-width:860px){.hero{grid-template-columns:1fr;align-content:center}.hero__arte{justify-self:center;width:min(86%,52svh)}}

/* Cartas y capítulos */
.cartas,.cap{background:var(--bg)}
.lv__textos p b{font-weight:500;color:var(--ink)}
.lv a.ir{display:flex;width:max-content;align-items:center;gap:8px;margin-top:14px;color:var(--azul);font:500 15px/1 var(--f-display);text-decoration:none}
.lv a.ir svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform 200ms var(--ease)}
.lv a.ir:hover svg{transform:translateX(3px)}
.lv a.ir:hover{text-decoration:underline;text-underline-offset:4px}
.lv__textos p:not(.activa) a{visibility:hidden}
.lv__textos p{max-width:44ch}
.lv__textos{min-height:12em}
.lv__bloque .lv__palabra{white-space:normal;max-width:14ch;line-height:1.02}
.cap-arte{width:100%;max-width:640px;aspect-ratio:16/9;border-radius:26px;display:grid;place-items:center;background:var(--g-bg);margin-top:10px}
.cap-arte svg{height:74%;width:auto;fill:var(--g-fo)}
.cap{padding-bottom:clamp(48px,8vh,96px)}
.previos{margin:0;padding:0 clamp(20px,5vw,64px);color:var(--ink-2);font-size:17px}
.previos a{color:var(--azul)}
@media (max-width:760px){.lv__bloque .lv__palabra{font-size:30px}.lv__bloque{min-height:80vh}}

/* Intro (transición por una forma) */
.ts h2{font-size:clamp(36px,5.2vw,72px);max-width:16ch}
.ts__a p{max-width:52ch}

/* Destacados: bloques de color a pantalla completa */
.dest{position:relative;isolation:isolate;overflow:hidden;min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:clamp(28px,5vh,56px);padding:clamp(88px,14vh,160px) clamp(20px,5vw,64px);color:var(--tiza)}
.dest--verde{background:var(--verde);--g:var(--verde-claro)}
.dest--azul{background:var(--azul);--g:var(--celeste)}
.dest--amarillo{background:var(--amarillo);--g:var(--naranja);color:var(--azul)}
.dest__forma{position:absolute;z-index:-1;right:-12vw;bottom:-16vw;width:min(72vw,980px);color:var(--g)}
.dest--azul .dest__forma{right:auto;left:-14vw;top:-10vw;bottom:auto}
.dest h2{margin:0;font:500 clamp(44px,8vw,96px)/.98 var(--f-display);letter-spacing:-.04em;max-width:12ch}
.dest .cifras{--num:88px;width:100%;max-width:1000px;margin:0}
.dest .cifras__lista{grid-template-columns:repeat(2,minmax(0,1fr))}
.cifra__n{white-space:nowrap}

/* Pila con parallax (los valores de "Se apila" de Transiciones de sección): cada bloque queda pegado arriba y el siguiente sube por encima.
   El que queda abajo se achica y se oscurece; el que sube llega con las esquinas redondeadas que se enderezan al cubrir.
   Adentro, tres capas con distinta velocidad: la Forma (más atrás) se atrasa más que las tarjetas, y estas más que el título. */
.pila{position:relative;background:var(--ink);--radio-pila:32px}
.pila__aire{height:70svh}
.pila > .dest{position:sticky;top:0;height:100svh;min-height:0;transform-origin:50% 0;
  transform:scale(calc(1 - var(--q, 0) * .08));filter:brightness(calc(1 - var(--q, 0) * .35))}
.pila > .dest ~ .dest,.pila > .cap{border-radius:calc((1 - var(--qe, 1)) * var(--radio-pila)) calc((1 - var(--qe, 1)) * var(--radio-pila)) 0 0;box-shadow:0 -30px 60px -30px rgba(10,30,74,.5)}
.pila > .cap{position:relative;z-index:1}
.dest__forma{transform:translate3d(0,calc((1 - var(--qe, 1)) * 34svh - var(--q, 0) * 14svh),0);will-change:transform}
.dest h2{transform:translate3d(0,calc((1 - var(--qe, 1)) * 6svh),0)}
.dest .cifras{transform:translate3d(0,calc((1 - var(--qe, 1)) * 14svh),0)}
@media (max-height:760px){.pila > .dest{padding-top:88px;padding-bottom:32px;gap:20px}.dest .cifras{--num:64px}.dest h2{font-size:clamp(40px,6vw,72px)}}
@media (prefers-reduced-motion:reduce){.pila > .dest{transform:none;filter:none}.dest__forma,.dest h2,.dest .cifras{transform:none}}
@media (max-width:760px){
  .dest .cifras{--num:44px}
  /* Índice de capítulos: con títulos largos la fila de nombres ensanchaba la columna; se desliza de costado y queda debajo de la barra */
  .lv__dos{grid-template-columns:minmax(0,1fr)}
  .lv__indice{top:76px;min-width:0}
  .lv__indice li{white-space:nowrap}
}

/* Pie */
.pie[data-variante="vida"] .pie__in{padding-top:clamp(104px,16vh,150px)}
.pie__cols--uno{display:block}
.pie__cols--uno ul{display:block;columns:3 220px;column-gap:32px}
.pie__cols--uno li{break-inside:avoid}
</style>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
${barra}
<main id="contenido">${hero}

  <section class="cartas" id="cartas" aria-label="Cartas de bienvenida">
    ${cartas}
  </section>
${intro}

  <div class="pila" id="destacados">${destacados}

  <section class="cap" id="capitulos" aria-label="Capítulos del reporte">
    ${capitulos}
  </section>
  </div>
</main>

${pieHtml}

<script src="../componentes/formas.js"></script>
<script src="../animadores-texto/animadores.js"></script>
<script>
${js}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "v2.html"), html);
console.log("v2.html", html.length, "bytes");
