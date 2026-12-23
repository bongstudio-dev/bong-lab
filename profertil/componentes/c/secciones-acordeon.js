/* Secciones en acordeón: las secciones del sitio en una escena fija. A la derecha, una pila de fotos donde una está
   abierta y las demás quedan en tiras; al bajar, la abierta cede el alto que gana la siguiente. El scroll solo dispara el
   cambio: la animación corre por tiempo y siempre termina, así nunca queda a mitad de camino entre dos secciones. A la izquierda, un
   panel del color de la sección con su nombre, sus páginas y un anillo de avance.
   Las secciones, sus textos, sus fotos y sus links salen de menu-sitio.js. */
(function () {
  // Lo que el menú no trae: el color de cada sección, su portada de eje y la foto de Novedades.
  var PROPIO = {
    empresa: { par: ["azul", "celeste"], portada: "portada-eje/empresa/" },
    comercial: { par: ["verde", "verde-claro"], portada: "portada-eje/comercial/" },
    sostenibilidad: { par: ["verde", "verde-claro"], portada: "portada-eje/" },
    empleo: { par: ["naranja", "terra"], portada: "portada-eje/empleo-y-formacion/" },
    finanzas: { par: ["azul", "celeste"], portada: "portada-eje/finanzas/" },
    proveedores: { par: ["naranja", "terra"], portada: "portada-eje/proveedores/" },
    novedades: { par: ["azul", "celeste"], foto: "pagina-eje-capas/media/visitas-06.webp" }
  };
  var FLECHA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* El marcado, el mismo para la muestra y para las páginas.
       menu      el menú del sitio (window.MENU_SITIO)
       raiz      la dirección de /profertil/ desde la página
       id        el id del titular
       titulo    el rótulo del panel
       sin       ids de secciones que no van (por ejemplo, la de la página donde está)
       destino   atributos que se suman a cada link */
  function marcado(d) {
    var raiz = d.raiz || "../", mas = d.destino || "", sin = d.sin || [];
    var items = d.menu.secciones.filter(function (s) { return sin.indexOf(s.id) < 0; });
    var id = d.id || "pf-se-t";
    function link(x) { return x.e ? ' href="' + esc(x.e) + '" target="_blank" rel="noopener"' : ' href="' + esc(raiz + x.r) + '"' + mas; }
    return '<section class="pf-se" data-c="secciones-acordeon" aria-labelledby="' + id + '">\n' +
      '  <div class="pf-se__pista" style="--n: ' + items.length + '">\n    <div class="pf-se__escena">\n' +
      '      <div class="pf-se__panel" aria-hidden="true"></div>\n' +
      '      <div class="pf-se__cab"><h2 class="pf-se__rotulo" id="' + id + '">' + esc(d.titulo || "Secciones") + '</h2>' +
      '<svg class="pf-se__anillo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle class="pf-se__avance" cx="12" cy="12" r="10" pathLength="1"/></svg></div>\n' +
      '      <ul class="pf-se__lista" role="list">\n' + items.map(function (s, i) {
        var o = PROPIO[s.id] || PROPIO.empresa;
        var paginas = s.items ? s.items.filter(function (x) { return x.r || x.e; }) : [{ n: s.notas[0].t, r: s.notas[0].r }];
        return '        <li class="pf-se__item" style="--i: ' + i + '; --c1: var(--' + o.par[0] + '); --c2: var(--' + o.par[1] + ')">\n' +
          '          <div class="pf-se__foto"><img src="' + esc(raiz + (s.foto || o.foto)) + '" alt="" decoding="async"></div>\n' +
          '          <div class="pf-se__txt">\n' +
          '            <div class="pf-se__centro"><h3 class="pf-se__linea pf-se__nombre"><span>' + esc(s.nombre) + '</span></h3>' +
          '<p class="pf-se__linea pf-se__breve"><span>' + esc(s.breve) + '</span></p>' +
          '<a class="pf-boton-color"' + link({ r: s.r || o.portada }) + ' aria-label="Ver ' + esc(s.nombre) + '">Ver sección' + FLECHA + '</a></div>\n' +
          '            <div class="pf-se__linea pf-se__paginas"><ul role="list">' + paginas.map(function (x) { return '<li><a' + link(x) + '>' + esc(x.n) + '</a></li>'; }).join("") + '</ul></div>\n' +
          '          </div>\n        </li>';
      }).join("\n") + '\n      </ul>\n    </div>\n  </div>\n</section>';
  }

  Libreria.sumar({
    id: "secciones-acordeon", nombre: "Secciones en acordeón", grupo: "Scroll", alto: 760, base: ["boton-color"],
    bajada: "Las secciones del sitio en una pantalla fija: al bajar, una foto se abre mientras la anterior se cierra y el panel cambia de nombre, color y páginas.",
    nota: "Scrolleá dentro del escenario, o tocá una tira para ir a su sección.",
    tamano: "ancha", previa: .3,
    controles: [
      { id: "fondo", tipo: "seg", etiqueta: "Panel", opciones: [["color", "Color"], ["tiza", "Tiza"]], def: "color", desc: "Color de la sección, o tiza con el nombre en ese color.", aplica: { attr: "data-fondo" } },
      { id: "paso", tipo: "rango", etiqueta: "Scroll por sección", min: 30, max: 120, paso: 5, def: 55, unidad: "svh", desc: "Cuánto hay que bajar para pasar a la siguiente.", aplica: { var: "--paso", unidad: "svh" } },
      { id: "tira", tipo: "rango", etiqueta: "Alto de las tiras", min: 3, max: 8, paso: .5, def: 5, unidad: "svh", desc: "Cuánto se ve de las fotos cerradas.", aplica: { var: "--tira-alto", unidad: "svh" } },
      { id: "oscuro", tipo: "rango", etiqueta: "Oscurecer tiras", min: 0, max: 80, paso: 5, def: 45, unidad: "%", desc: "Velo negro sobre las fotos cerradas.", aplica: { var: "--oscuro", unidad: "%" } },
      { id: "abre", tipo: "rango", etiqueta: "Apertura de la foto", min: 300, max: 1800, paso: 50, def: 900, unidad: "ms", desc: "Lo que tarda una foto en abrirse mientras la otra se cierra.", aplica: { var: "--abre", unidad: "ms" } },
      { id: "dura", tipo: "rango", etiqueta: "Cambio de texto", min: 200, max: 1000, paso: 20, def: 520, unidad: "ms", desc: "Lo que tarda el texto en pasar de una sección a otra.", aplica: { var: "--dura", unidad: "ms" } }
    ],
    claves: [
      "Las secciones salen de menu-sitio.js: si cambia un nombre, una foto o un link del menú, cambia acá.",
      "El scroll dispara el cambio y la animación corre por tiempo: donde se frene, siempre hay una sección completa.",
      "Fotos, velo y anillo salen de un solo valor animado (--pf-se-a, la sección activa). Si el cambio se interrumpe, sigue desde donde está sin desarmarse.",
      "El alto que cede una foto es el que gana la otra: la pila siempre mide lo mismo y las calles no se mueven solas.",
      "El texto y el color cambian junto con la foto. El nombre sale hacia arriba y las páginas hacia abajo.",
      "Las medidas salen de la grilla de la plantilla: panel en las columnas 1 y 2, fotos en la 3 y la 4.",
      "Ningún contenedor de afuera puede llevar overflow: hidden: la escena dejaría de quedar fija."
    ],
    accesibilidad: "Cada sección es un ítem de lista con su título y sus links. Con teclado, las tiras son botones que llevan a su sección. Con movimiento reducido o sin JS, las secciones van una debajo de otra, completas.",
    css: function () {
      return `
/* Medidas: las de la plantilla (--pq-*) cuando está; si no, las mismas a mano para la librería. */
/* La sección activa, como número: es lo único que se anima. De ella salen las fotos, el velo y el anillo. */
@property --pf-se-a { syntax: "<number>"; inherits: true; initial-value: 0; }
.pf-se { --paso: 55svh; --tira-alto: 5svh; --oscuro: 45%; --dura: 520ms; --abre: 900ms;
  --m: var(--pq-m, 32px); --g: var(--pq-g, 16px); --calle: var(--pq-e-2, 8px); --aire: var(--pq-e-6, 24px);
  --tope: var(--pf-barra-h, 0px); color: var(--tiza); font-family: var(--f-body); }
.pf-se ul { margin: 0; padding: 0; list-style: none; }
.pf-se__escena { padding: var(--m); }
.pf-se__panel, .pf-se__anillo { display: none; }
.pf-se__rotulo { margin: 0; font: 500 var(--pq-t-dato, var(--texto-cuerpo))/1.2 var(--f-body); color: var(--ink); }
.pf-se__lista { display: grid; gap: var(--g); padding-top: var(--aire) !important; }
.pf-se__item { display: grid; grid-template-columns: 1fr 1fr; gap: var(--g); }
.pf-se__foto { position: relative; order: 2; min-height: 60svh; overflow: hidden; border-radius: var(--pq-radio-foto, var(--radio-media)); background: var(--ink); }
.pf-se__foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pf-se__txt { display: grid; grid-template-rows: 1fr auto 1fr; padding: var(--aire); text-align: center; border-radius: var(--pq-radio, var(--radio-tarjeta)); background: var(--c1); }
.pf-se__centro { grid-row: 2; display: grid; justify-items: center; }
.pf-se__nombre { margin: 0; font: 500 var(--pq-t-seccion, var(--texto-titulo))/1.04 var(--f-display); letter-spacing: var(--pq-tracking-titular, -.03em); }
.pf-se__breve { margin: var(--pq-titulo-bajada, 8px) 0 var(--aire); font-size: var(--pq-t-dato, var(--texto-cuerpo)); line-height: 1.4; }
.pf-se__paginas { grid-row: 3; align-self: end; justify-self: center; max-width: 46ch; font-size: var(--pq-t-dato, var(--texto-cuerpo)); line-height: 1.5; }
.pf-se__paginas ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 var(--pq-e-4, 16px); }
.pf-se__paginas a { color: inherit; text-decoration: none; }
.pf-se a:focus-visible, .pf-se__ir:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; border-radius: 4px; }
@media (hover: hover) { .pf-se__paginas a:hover { text-decoration: underline; text-underline-offset: .2em; } }
/* Panel en tiza: el nombre toma el color de la sección. */
.pf-se[data-fondo="tiza"] .pf-se__txt { background: var(--card); color: var(--ink); }
.pf-se[data-fondo="tiza"] .pf-se__nombre { color: var(--c1); }
.pf-se[data-fondo="tiza"] .pf-boton-color { background: var(--c1); color: var(--tiza); }

/* La escena fija. La clase la pone el código cuando hay movimiento. */
.pf-se--viva .pf-se__pista { position: relative; --pantalla: calc(100svh - var(--tope)); --caja: calc(var(--pantalla) - 2 * var(--m));
  height: calc(var(--pantalla) + var(--n) * var(--paso)); --pf-se-a: var(--activa-n, 0); transition: --pf-se-a var(--abre) var(--ease);
  --fotos: var(--caja); --tira: max(14px, var(--tira-alto));
  --abierta: calc(var(--fotos) - (var(--n) - 1) * (var(--tira) + var(--calle))); --cede: calc(var(--abierta) - var(--tira)); }
.pf-se--viva .pf-se__escena { position: sticky; top: var(--tope); height: var(--pantalla); display: grid; grid-template: minmax(0, 1fr) / repeat(2, minmax(0, 1fr)); gap: var(--g); }
.pf-se--viva .pf-se__panel { display: block; grid-area: 1 / 1; border-radius: var(--pq-radio, var(--radio-tarjeta)); background: var(--activa, var(--azul)); transition: background-color var(--dura) var(--ease); }
.pf-se--viva[data-fondo="tiza"] .pf-se__panel { background: var(--card); }
.pf-se--viva .pf-se__cab { grid-area: 1 / 1; align-self: start; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding: var(--aire); pointer-events: none; }
.pf-se--viva .pf-se__rotulo { color: inherit; }
.pf-se--viva[data-fondo="tiza"] .pf-se__cab { color: var(--ink); }
.pf-se--viva .pf-se__anillo { display: block; width: 24px; height: 24px; transform: rotate(-90deg); fill: none; stroke: currentColor; stroke-width: 2; }
.pf-se__anillo circle:first-child { opacity: .25; }
.pf-se__avance { stroke-dasharray: 1; stroke-dashoffset: calc(1 - (var(--pf-se-a) + 1) / var(--n)); }
.pf-se--viva .pf-se__lista, .pf-se--viva .pf-se__item { display: contents; }

/* Las fotos: todas miden lo que mide la abierta. Se ubican con translate y se recortan con clip-path; la imagen se corre
   la mitad de lo recortado, así cada tira muestra el centro de su foto.
   --cerrada: 0 abierta, 1 tira. --abajo: 0 en su lugar, 1 corrida hacia abajo por la que está abierta arriba. */
.pf-se--viva .pf-se__foto { grid-area: 1 / 2; order: 0; min-height: 0; height: var(--abierta); overflow: visible; border-radius: 0; background: none;
  --d: calc(var(--i) - var(--pf-se-a)); --cerrada: min(1, max(var(--d), -1 * var(--d))); --abajo: clamp(0, var(--d), 1);
  transform: translateY(calc(var(--i) * (var(--tira) + var(--calle)) + var(--cede) * var(--abajo)));
  clip-path: inset(0 0 calc(var(--cede) * var(--cerrada)) 0 round var(--pq-radio-foto, var(--radio-media))); }
.pf-se--viva .pf-se__foto img { transform: translateY(calc(var(--cede) * var(--cerrada) / -2)); }
.pf-se--viva .pf-se__foto::after { content: ""; position: absolute; inset: 0; background: var(--color-negro); pointer-events: none; opacity: calc(var(--oscuro) * var(--cerrada)); }
.pf-se__ir { position: absolute; inset: 0; z-index: 1; width: 100%; padding: 0; border: 0; background: none; color: var(--tiza); cursor: pointer; }

/* Los textos: todos en el mismo lugar, uno a la vista. Cada línea se corre adentro de su ventana; el botón no se mueve. */
.pf-se--viva .pf-se__txt { grid-area: 1 / 1; z-index: 1; background: none; visibility: hidden; pointer-events: none; transition: visibility 0s linear calc(var(--dura) + 80ms); }
.pf-se--viva .pf-se__txt:not(.pf-en-vista) .pf-boton-color { visibility: hidden; }
.pf-se--viva .pf-se__txt.pf-en-vista { visibility: visible; pointer-events: auto; transition-delay: 0s; }
.pf-se--viva .pf-se__linea { overflow: clip; padding-block: .12em .2em; margin-block-end: -.2em; }
.pf-se--viva .pf-se__breve { margin-block-end: calc(var(--aire) - .2em); }
.pf-se--viva .pf-se__linea > * { display: block; transform: translateY(125%); transition: transform var(--dura) var(--curva-vista) var(--sale, 0ms); }
.pf-se--viva .pf-se__breve { --sale: 50ms; }
.pf-se--viva .pf-se__paginas { --sale: 60ms; }
.pf-se--viva .pf-se__paginas > ul { display: flex; transform: translateY(-125%); }
.pf-se--viva .pf-fue .pf-se__linea > * { transform: translateY(-125%); }
.pf-se--viva .pf-fue .pf-se__paginas > ul { transform: translateY(125%); }
.pf-se--viva .pf-en-vista .pf-se__linea > * { transform: none; }
.pf-se__marca { position: absolute; left: 0; width: 1px; height: var(--paso); top: calc(var(--i) * var(--paso) + 50svh); visibility: hidden; pointer-events: none; }

/* La primera y la última cubren también la llegada y la salida de la escena. */
.pf-se__marca--primera { top: 0; height: calc(var(--paso) + 50svh); }
.pf-se__marca--ultima { height: auto; bottom: 0; }

/* Celular: las fotos arriba y el panel abajo. */
@media (max-width: 760px) {
  .pf-se { --m: var(--pq-m, 20px); --g: var(--pq-g, 12px); --calle: var(--pq-e-1, 4px); --aire: var(--pq-e-4, 16px); }
  .pf-se__item { grid-template-columns: minmax(0, 1fr); }
  .pf-se__foto { order: 0; min-height: 0; aspect-ratio: 4 / 3; }
  .pf-se__txt { min-height: 320px; }
  .pf-se--viva .pf-se__pista { --fotos: calc((var(--caja) - var(--g)) * .46); --tira: max(12px, var(--tira-alto) * .5); }
  /* Las páginas tienen siempre el mismo lugar (hasta cuatro renglones): el botón queda quieto al cambiar de sección. */
  .pf-se--viva .pf-se__txt { grid-template-rows: minmax(40px, 1fr) auto minmax(84px, 1fr); }
  .pf-se .pf-boton-color { --alto: var(--btn-m); }
  .pf-se__paginas { font-size: var(--texto-chico); line-height: 1.4; }
  .pf-se--viva .pf-se__escena { grid-template: var(--fotos) minmax(0, 1fr) / minmax(0, 1fr); }
  .pf-se--viva .pf-se__foto { grid-area: 1 / 1; aspect-ratio: auto; }
  .pf-se--viva :is(.pf-se__panel, .pf-se__cab, .pf-se__txt) { grid-area: 2 / 1; min-height: 0; }
}`.trim();
    },
    html: function () {
      return marcado({ menu: window.MENU_SITIO, raiz: "../", titulo: "Secciones", destino: ' target="_blank"' });
    },
    marcado: marcado,
    js: function () {
      return "(" + function () {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        document.querySelectorAll(".pf-se:not(.pf-se--viva)").forEach(function (raiz) {
          var pista = raiz.querySelector(".pf-se__pista"), items = [].slice.call(raiz.querySelectorAll(".pf-se__item"));
          raiz.classList.add("pf-se--viva");
          function elegir(n) {
            items.forEach(function (li, i) {
              var t = li.querySelector(".pf-se__txt");
              t.classList.toggle("pf-en-vista", i === n); t.classList.toggle("pf-fue", i < n);
            });
            raiz.style.setProperty("--activa-n", n);
            raiz.style.setProperty("--activa", items[n].style.getPropertyValue("--c1"));
          }
          // Una marca quieta por sección, del largo de su tramo. La que cruza la mitad de la pantalla dice qué sección va; el resto lo anima el CSS.
          var ojo = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) elegir(+e.target.dataset.i); });
          }, { root: document, rootMargin: "-50% 0px -50% 0px" });
          items.forEach(function (li, i) {
            var m = document.createElement("span");
            m.className = "pf-se__marca" + (i ? i === items.length - 1 ? " pf-se__marca--ultima" : "" : " pf-se__marca--primera"); m.dataset.i = i; m.style.setProperty("--i", i); m.setAttribute("aria-hidden", "true");
            pista.appendChild(m); ojo.observe(m);
            // Tocar una foto lleva a su sección: solo mueve el scroll.
            var b = document.createElement("button");
            b.type = "button"; b.className = "pf-se__ir"; b.setAttribute("aria-label", "Ir a " + li.querySelector(".pf-se__nombre").textContent);
            b.addEventListener("click", function () {
              var r = pista.getBoundingClientRect(), tope = parseFloat(getComputedStyle(raiz.querySelector(".pf-se__escena")).top) || 0;
              scrollTo({ top: scrollY + r.top - tope + (i + .3) * (r.height - raiz.querySelector(".pf-se__escena").offsetHeight) / items.length, behavior: "smooth" });
            });
            li.querySelector(".pf-se__foto").appendChild(b);
          });
          elegir(0);
        });
      }.toString() + ")();";
    }
  });
})();
