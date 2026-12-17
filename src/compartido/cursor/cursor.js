// Cursor del sitio (ver cursor.css). Lo arma este script al cargar la página; el HTML no lleva nada.
//
// Movimiento: el punto va donde está el mouse en cada cuadro; el halo lo persigue con una constante de tiempo
// (--pf-cur-retraso) y se estira un poco en la dirección en que va, como si el punto lo arrastrara.
//
// Variantes: se deciden por el elemento que está bajo el mouse. Primero manda data-cursor="..." en el elemento o en
// un padre (toca, arrastrar, ampliar, texto, oculto, normal); si no hay, la lista VARIANTES de abajo, que reúne las
// piezas del sitio que ya tenían un cursor propio (grab, zoom-in, text). Una variante nueva: su clase pf-cur--<nombre>
// en cursor.css y su selector acá.
//
// Color: el de la sección (--pe-1 en las páginas de eje, azul en el resto). Sobre los bloques de color toma el que
// la página ya define para la selección de texto (--sel-fondo, tiza sobre color). Si aun así queda sin contraste con
// el fondo, pasa a tiza o a tinta.
(function () {
  if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (document.querySelector(".pf-cur")) return;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");

  var VARIANTES = [
    ["texto", "input:not([type=checkbox],[type=radio],[type=range],[type=button],[type=submit],[type=reset],[type=color],[type=file]), textarea, [contenteditable=''], [contenteditable=true], .textLayer span"],
    ["oculto", "iframe, video[controls]"],
    ["arrastrar", ".pq-carrusel__tira, .pq-sl__ventana, .pr-bolsa3d, #pf-dest"],
    ["ampliar", ".pf-fo__b"],
    ["toca", "a[href], button:not(:disabled), summary, label, select, [role=button], [role=tab], [role=link], [tabindex]:not([tabindex='-1']), .pf-doc, .pf-ct-cab, .pq-zonas[data-js] [data-zona], .pq-mapa__mapa--apunta"]
  ];
  var NOMBRES = ["toca", "arrastrar", "ampliar", "texto", "oculto"];

  // --- Piezas ---
  var raiz = document.createElement("div");
  raiz.className = "pf-cur";
  raiz.setAttribute("aria-hidden", "true");
  raiz.innerHTML =
    '<div class="pf-cur__halo"><b><i>' +
      '<svg class="pf-cur__icono pf-cur__icono--arrastrar" viewBox="-12 -12 24 24"><path d="M-4.5 -4 L-8.5 0 L-4.5 4 M4.5 -4 L8.5 0 L4.5 4"/></svg>' +
      '<svg class="pf-cur__icono pf-cur__icono--ampliar" viewBox="-12 -12 24 24"><path d="M0 -5.5 V5.5 M-5.5 0 H5.5"/></svg>' +
    "</i></b></div>" +
    '<div class="pf-cur__punto"><i></i></div>';
  var halo = raiz.firstChild, punto = raiz.lastChild;

  function montar() {
    document.body.appendChild(raiz);
    document.documentElement.classList.add("pf-con-cursor");
  }
  if (document.body) montar(); else document.addEventListener("DOMContentLoaded", montar);

  function num(nombre, defecto) {
    var v = parseFloat(getComputedStyle(raiz).getPropertyValue(nombre));
    return isNaN(v) ? defecto : v;
  }

  // --- Posición ---
  var x = -100, y = -100, hx = x, hy = y, visto = false, ultimo = 0, cambio = true, mirado = 0;
  var retraso = 90;

  addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") { raiz.classList.remove("pf-cur--visible"); return; }
    x = e.clientX; y = e.clientY;
    if (!visto) { visto = true; hx = x; hy = y; retraso = num("--pf-cur-retraso", 90); mirar(e.target); }
    raiz.classList.add("pf-cur--visible");
    raiz.classList.remove("pf-cur--fuera");
    cambio = true;
  }, { passive: true });

  // El mouse se va de la ventana (o entra en un iframe): el cursor se apaga.
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) raiz.classList.add("pf-cur--fuera"); });
  addEventListener("blur", function () { raiz.classList.add("pf-cur--fuera"); });

  function cuadro(t) {
    var dt = ultimo ? Math.min(64, t - ultimo) : 16;
    ultimo = t;
    if (visto) {
      punto.style.translate = x + "px " + y + "px";
      var k = quieto.matches ? 1 : 1 - Math.exp(-dt / Math.max(1, retraso));
      var dx = x - hx, dy = y - hy;
      hx += dx * k; hy += dy * k;
      if (Math.abs(dx) < .05 && Math.abs(dy) < .05) { hx = x; hy = y; }
      halo.style.translate = hx + "px " + hy + "px";
      // Estiramiento: cuanto más lejos quedó el halo, más se alarga hacia el punto (tope 18%).
      var d = Math.hypot(x - hx, y - hy);
      var est = quieto.matches ? 1 : 1 + Math.min(.18, d / 260);
      halo.style.setProperty("--pf-cur-est", est.toFixed(3));
      if (d > .5) halo.style.setProperty("--pf-cur-ang", (Math.atan2(y - hy, x - hx) * 180 / Math.PI).toFixed(1) + "deg");
      // Lo que está bajo el mouse puede cambiar sin que entre a otro elemento (scroll, el mapa marca el lugar
      // más cercano, un carrusel que empieza a arrastrar): se vuelve a mirar cada 90 ms mientras algo se mueve.
      if (cambio && t - mirado > 90) { mirado = t; cambio = false; mirar(document.elementFromPoint(x, y)); }
    }
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);

  addEventListener("pointerover", function (e) { if (e.pointerType === "mouse") mirar(e.target); }, { passive: true });
  addEventListener("scroll", function () { cambio = true; }, { passive: true, capture: true });

  // --- Variante y color según lo que hay bajo el mouse ---
  var actual = null, variante = "", colorAct = "";
  function mirar(el) {
    if (!el || el.nodeType !== 1) return;
    var v = "normal";
    var marcado = el.closest("[data-cursor]");
    if (marcado) v = marcado.getAttribute("data-cursor");
    else for (var i = 0; i < VARIANTES.length; i++) if (el.closest(VARIANTES[i][1])) { v = VARIANTES[i][0]; break; }
    if (v !== variante) {
      variante = v;
      NOMBRES.forEach(function (n) { raiz.classList.toggle("pf-cur--" + n, n === v); });
    }
    if (el !== actual) { actual = el; pintar(el); }
  }

  // Colores: un canvas de 1 px pasa cualquier color de CSS (hex, oklch, color-mix) a RGB.
  var lienzo = document.createElement("canvas"); lienzo.width = lienzo.height = 1;
  var cx = lienzo.getContext("2d", { willReadFrequently: true });
  var cache = {};
  function rgb(c) {
    if (!c) return null;
    if (cache[c]) return cache[c];
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    var d = cx.getImageData(0, 0, 1, 1).data;
    return (cache[c] = { r: d[0], g: d[1], b: d[2], a: d[3] / 255 });
  }
  function lum(c) {
    function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
    return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b);
  }
  function contraste(a, b) { var la = lum(a), lb = lum(b); return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05); }
  function fondo(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var c = getComputedStyle(n).backgroundColor;
      var p = rgb(c);
      if (p && p.a > .6) return p;
    }
    return rgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 254, b: 239, a: 1 };
  }
  function pintar(el) {
    var cs = getComputedStyle(el);
    var c = cs.getPropertyValue("--sel-fondo").trim() || cs.getPropertyValue("--pe-1").trim() || cs.getPropertyValue("--azul").trim() || "#003DA5";
    var pc = rgb(c), bg = fondo(el);
    if (pc && bg && contraste(pc, bg) < 2.2) {
      var tiza = cs.getPropertyValue("--tiza").trim() || "#FFFEEF", tinta = cs.getPropertyValue("--ink").trim() || "#0A1E4A";
      c = contraste(rgb(tiza), bg) >= contraste(rgb(tinta), bg) ? tiza : tinta;
    }
    if (c !== colorAct) { colorAct = c; raiz.style.setProperty("--pf-cur-c", c); }
  }

  // --- Clic: el punto se aprieta y suelta una onda ---
  addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    raiz.classList.add("pf-cur--apretado");
    cambio = true;
    if (variante === "texto" || variante === "oculto" || variante === "arrastrar") return;
    var onda = document.createElement("div");
    onda.className = "pf-cur__onda";
    onda.style.translate = e.clientX + "px " + e.clientY + "px";
    var anillo = document.createElement("i");
    onda.appendChild(anillo);
    raiz.appendChild(onda);
    var p = num("--pf-cur-punto", 10), fin = p * 7;
    // Se abre rápido y frena (la forma) mientras se apaga parejo (la opacidad): así se ve la onda entera.
    var dur = quieto.matches ? 300 : 650;
    anillo.animate([
      { width: p + "px", height: p + "px", borderWidth: p / 2 + "px" },
      { width: fin + "px", height: fin + "px", borderWidth: "1px" }
    ], { duration: dur, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "forwards" });
    var anim = anillo.animate([{ opacity: 1 }, { opacity: .85, offset: .3 }, { opacity: 0 }], { duration: dur, easing: "ease-in", fill: "forwards" });
    anim.onfinish = function () { onda.remove(); };
  });
  function soltar() { raiz.classList.remove("pf-cur--apretado"); cambio = true; }
  addEventListener("pointerup", soltar);
  addEventListener("pointercancel", soltar);
})();
