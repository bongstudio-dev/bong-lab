// Cursor del sitio (ver cursor.css). Lo arma este script al cargar la página; el HTML no lleva nada.
//
// Movimiento: el punto va donde está el mouse; el halo lo persigue con una constante de tiempo (--pf-cur-retraso),
// se estira un poco hacia donde va y nunca deja que el punto le salga del borde: si se queda atrás, el punto lo
// arrastra. Cuando todo está quieto el bucle se apaga; lo despierta el próximo movimiento.
//
// Variantes: se deciden por lo que está bajo el mouse. Primero manda data-cursor="..." en el elemento o en un padre
// (toca, arrastrar, ampliar, descargar, externo, copiar, info, texto, oculto, normal); si no hay, la lista VARIANTES
// de abajo y después los links (descarga o sitio externo). Una variante nueva: su clase pf-cur--<nombre> en
// cursor.css, su ícono en ICONOS si lleva y su selector acá.
//
// Color: el de la sección (--pe-1 en las páginas de eje, azul en el resto). Sobre los bloques de color toma el que
// la página ya define para la selección de texto (--sel-fondo, tiza sobre color); si aun así no contrasta con el
// fondo pasa a tiza o a tinta. Sobre fotos y video, y siempre en el menú (la barra y su cajón), va de vidrio: tiza
// con halo esmerilado. Cualquier otra zona lo pide con data-cursor-fondo="vidrio".
//
// Modo blanco (data-cursor-modo="blanco" en <html>): blanco con fusión por diferencia en los fondos lisos; sobre
// fotos, video y el menú, vidrio como en el modo color. No se calcula contraste.
//
// Mapa de lugares: el punto se va hacia el lugar que el mapa marca como más cercano, como un imán.
(function () {
  if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (document.querySelector(".pf-cur")) return;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");

  var VARIANTES = [
    ["oculto", "iframe, video[controls], .pf-pie__revela"],
    ["texto", "input:not([type=checkbox],[type=radio],[type=range],[type=button],[type=submit],[type=reset],[type=color],[type=file],[type=image]), textarea, [contenteditable=''], [contenteditable=true], .textLayer span"],
    ["arrastrar", ".pq-carrusel__tira, .pq-sl__ventana, .pr-bolsa3d, #pf-dest"],
    ["ampliar", ".pf-fo__b"],
    ["copiar", ".pf-copiar, .pf-v-copiar, button[aria-label^='Copiar']"],
    ["info", ".pq-fila__ods-i"]
  ];
  var TOCA = "a[href], button:not(:disabled), summary, label, select, [role=button], [role=tab], [role=link], [tabindex]:not([tabindex='-1']), .pf-doc, .pf-ct-cab, .pq-zonas[data-js] [data-zona], .pq-mapa__mapa--apunta";
  var ICONOS = {
    arrastrar: '<path d="M-4.5 -4 L-8.5 0 L-4.5 4 M4.5 -4 L8.5 0 L4.5 4"/>',
    ampliar: '<path d="M0 -5.5 V5.5 M-5.5 0 H5.5"/>',
    descargar: '<path d="M0 -6 V4.5 M-4 0.5 L0 4.5 L4 0.5 M-5.5 7 H5.5"/>',
    externo: '<path d="M-4.5 4.5 L4.5 -4.5 M-2.5 -4.5 H4.5 V2.5"/>',
    copiar: '<path d="M-2.5 -5.5 H5.5 V2.5 M-5.5 -2.5 H2.5 V5.5 H-5.5 Z"/>',
    copiado: '<path d="M-5.5 0.5 L-1.5 4.5 L5.5 -3.5"/>',
    info: '<path d="M0 -1 V5.5"/><circle cx="0" cy="-5" r=".4"/>'
  };
  // Escala del halo y del punto en cada variante, para saber cuánto lugar tiene el punto adentro (lo demás sale del CSS).
  var CON_ICONO = { arrastrar: 1, ampliar: 1, descargar: 1, externo: 1, copiar: 1, info: 1 };
  var NOMBRES = ["toca", "arrastrar", "ampliar", "descargar", "externo", "copiar", "info", "texto", "oculto"];

  // --- Piezas ---
  var raiz = document.createElement("div");
  raiz.className = "pf-cur";
  raiz.setAttribute("aria-hidden", "true");
  var svgs = "";
  for (var k in ICONOS) svgs += '<svg class="pf-cur__icono pf-cur__icono--' + k + '" viewBox="-12 -12 24 24">' + ICONOS[k] + "</svg>";
  raiz.innerHTML = '<div class="pf-cur__halo"><b><i>' + svgs + '</i></b></div><div class="pf-cur__punto"><i></i></div>';
  var halo = raiz.firstChild, punto = raiz.lastChild, estira = halo.firstChild;
  var escrito = { p: "", h: "", b: "" };   // lo último escrito en cada pieza: no se reescribe lo que no cambió

  var med = {}, blanco = false;
  function num(cs, nombre, defecto) { var v = parseFloat(cs.getPropertyValue(nombre)); return isNaN(v) ? defecto : v; }
  function medir() {
    var cs = getComputedStyle(raiz);
    med = { retraso: num(cs, "--pf-cur-retraso", 70), punto: num(cs, "--pf-cur-punto", 10), halo: num(cs, "--pf-cur-halo", 34),
      crece: num(cs, "--pf-cur-crece", 1.75), achica: num(cs, "--pf-cur-achica", .7), grande: num(cs, "--pf-cur-grande", 2),
      masa: num(cs, "--pf-cur-masa", .5) };
    blanco = document.documentElement.getAttribute("data-cursor-modo") === "blanco";
    raiz.classList.toggle("pf-cur--blanco", blanco);
  }
  function montar() {
    document.body.appendChild(raiz);
    document.documentElement.classList.add("pf-con-cursor");
    medir();
  }
  if (document.body) montar(); else document.addEventListener("DOMContentLoaded", montar);
  // Una página que cambia los ajustes en vivo (el probador) avisa con este evento: se releen y se vuelve a pintar.
  addEventListener("pf-cur-medir", function () { medir(); actual = null; pendiente = true; if (visto) despertar(); });

  // --- Posición ---
  var mx = -100, my = -100;   // el mouse
  var px = mx, py = my;       // el punto (con el imán puede no estar sobre el mouse)
  var hx = mx, hy = my;       // el halo
  var visto = false, corriendo = false, ultimo = 0, mirado = 0, pendiente = true;
  var iman = null;            // el centro del lugar marcado del mapa, si el mouse está sobre el mapa

  function despertar() { if (!corriendo) { corriendo = true; ultimo = 0; requestAnimationFrame(cuadro); } }

  addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") { raiz.classList.remove("pf-cur--visible"); return; }
    mx = e.clientX; my = e.clientY;
    if (!visto) { visto = true; px = hx = mx; py = hy = my; mirar(e.target); }
    raiz.classList.add("pf-cur--visible");
    raiz.classList.remove("pf-cur--fuera");
    pendiente = true;
    despertar();
  }, { passive: true });

  // El mouse se va de la ventana (o entra en un iframe): el cursor se apaga.
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) raiz.classList.add("pf-cur--fuera"); });
  addEventListener("blur", function () { raiz.classList.add("pf-cur--fuera"); });

  // Cuánto puede alejarse el punto del centro del halo sin salirse (con las escalas de la variante actual).
  function holgura() {
    var eh = variante === "toca" ? med.crece : CON_ICONO[variante] ? med.grande : 1;
    var ep = variante === "toca" ? med.achica : 1;
    return Math.max(0, (med.halo * eh - med.punto * ep) / 2 - 1.5);
  }

  function cuadro(t) {
    var dt = ultimo ? Math.min(64, t - ultimo) : 16;
    ultimo = t;
    // Lo que está bajo el mouse puede cambiar sin que entre a otro elemento (scroll, el mapa marca otro lugar, un
    // carrusel empieza a arrastrar): se vuelve a mirar cada 90 ms mientras algo se mueve.
    if (pendiente && t - mirado > 90) { mirado = t; pendiente = false; mirar(document.elementFromPoint(mx, my), true); }

    // El punto: sobre el mouse, o tirado hacia el lugar del mapa.
    var tx = mx, ty = my;
    if (iman) {
      var r = iman.getBoundingClientRect();
      tx = mx + (r.left + r.width / 2 - mx) * .85; ty = my + (r.top + r.height / 2 - my) * .85;
    }
    var kp = iman && !quieto.matches ? 1 - Math.exp(-dt / 45) : 1;
    px += (tx - px) * kp; py += (ty - py) * kp;

    // El halo: persigue al punto y, si se queda atrás más que la holgura, el punto lo arrastra.
    var k = quieto.matches ? 1 : 1 - Math.exp(-dt / Math.max(1, med.retraso));
    hx += (px - hx) * k; hy += (py - hy) * k;
    var dx = px - hx, dy = py - hy, d = Math.hypot(dx, dy), max = holgura();
    if (d > max) { hx = px - dx / d * max; hy = py - dy / d * max; d = max; }
    if (d < .05 && Math.abs(tx - px) < .05 && Math.abs(ty - py) < .05) { hx = px = tx; hy = py = ty; d = 0; }

    var tp = px.toFixed(1) + "px " + py.toFixed(1) + "px", th = hx.toFixed(1) + "px " + hy.toFixed(1) + "px";
    if (tp !== escrito.p) punto.style.translate = escrito.p = tp;
    if (th !== escrito.h) halo.style.translate = escrito.h = th;
    // Estiramiento hacia donde va (con ícono, quieto o masa 0, nada).
    var est = quieto.matches || !max || !med.masa || CON_ICONO[variante] ? 1 : 1 + .16 * med.masa * d / max;
    var tf = "none";
    if (est > 1.002) { var ang = (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1); tf = "rotate(" + ang + "deg) scale(" + est.toFixed(3) + ", " + (2 - est).toFixed(3) + ") rotate(" + (-ang) + "deg)"; }
    if (tf !== escrito.b) estira.style.transform = escrito.b = tf;

    // Quieto del todo: se apaga hasta el próximo movimiento.
    if (d === 0 && !pendiente && !iman) { corriendo = false; return; }
    requestAnimationFrame(cuadro);
  }

  // pointerover llega antes que el pointermove del mismo movimiento: se toma la posición de este evento, si no el fondo
  // se mediría donde estaba el mouse antes y el cambio (vidrio, color) recién llegaría en la relectura.
  addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    mirar(e.target); despertar();
  }, { passive: true });
  addEventListener("scroll", function () { pendiente = true; if (visto) despertar(); }, { passive: true, capture: true });

  // --- Variante y color según lo que hay bajo el mouse ---
  var actual = null, variante = "", colorAct = "", fotoAct = false;
  function cual(el) {
    var marcado = el.closest("[data-cursor]");
    if (marcado) return marcado.getAttribute("data-cursor");
    for (var i = 0; i < VARIANTES.length; i++) if (el.closest(VARIANTES[i][1])) return VARIANTES[i][0];
    var a = el.closest("a[href]");
    if (a) {
      if (a.hasAttribute("download") || /\.(pdf|zip|docx?|xlsx?|pptx?)([?#]|$)/i.test(a.getAttribute("href"))) return "descargar";
      if (/^https?:/i.test(a.href) && a.host !== location.host) return "externo";
    }
    return el.closest(TOCA) ? "toca" : "normal";
  }
  // forzar: volver a pintar aunque sea el mismo elemento (dentro de una misma caja puede cambiar lo que hay detrás,
  // como una foto que no recibe el mouse).
  function mirar(el, forzar) {
    if (!el || el.nodeType !== 1) return;
    var v = cual(el);
    if (v !== variante) {
      variante = v;
      NOMBRES.forEach(function (n) { raiz.classList.toggle("pf-cur--" + n, n === v); });
      if (v !== "copiar") raiz.classList.remove("pf-cur--copiado");
    }
    if (v === "texto") {
      var fs = parseFloat(getComputedStyle(el).fontSize) || 16;
      raiz.style.setProperty("--pf-cur-linea", Math.round(fs * 1.25) + "px");
    }
    // El imán: solo sobre el mapa y con un lugar marcado como el más cercano.
    var mapa = el.closest(".pq-mapa__mapa--apunta");
    var marca = mapa && mapa.querySelector(".pq-mapa__punto.pq-mapa--encima .pq-mapa__centro");
    iman = marca || null;
    if (el !== actual || iman || forzar) {
      var nuevo = el !== actual;
      actual = el; pintar(el);
      // El hover de la propia pieza puede cambiarle el fondo con una transición: se vuelve a mirar cuando termina.
      if (nuevo) { clearTimeout(repinta); repinta = setTimeout(function () { if (actual === el) pintar(el); }, 320); }
    }
  }
  var repinta = 0;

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
  var MEDIOS = { IMG: 1, VIDEO: 1, CANVAS: 1, PICTURE: 1 };
  var MENU = ".pf-barra, .pf-nl, [data-cursor-fondo=vidrio]";
  // Lo que se ve detrás del mouse, de arriba hacia abajo: una foto o un vidrio (devuelve "foto") o el primer fondo lleno.
  function fotoAdentro(n) {
    var m = n.querySelectorAll("img, video, picture, canvas");
    if (!m.length || m.length > 40) return false;
    for (var i = 0; i < m.length; i++) {
      var r = m[i].getBoundingClientRect();
      if (mx >= r.left && mx <= r.right && my >= r.top && my <= r.bottom && !m[i].closest(".pf-pie__revela")) return true;
    }
    return false;
  }
  function fondo(el) {
    var pila = document.elementsFromPoint ? document.elementsFromPoint(mx, my) : [el];
    // Las fotos que no reciben el mouse (las de un carrusel que se arrastra) no aparecen en la pila: se buscan adentro
    // del elemento de arriba de todo.
    if (pila[0] && fotoAdentro(pila[0])) return "foto";
    for (var i = 0; i < pila.length; i++) {
      var n = pila[i];
      if (n === raiz || raiz.contains(n)) continue;
      if (MEDIOS[n.tagName] && !(n.closest && n.closest(".pf-pie__revela"))) return "foto";
      var cs = getComputedStyle(n);
      if (cs.backgroundImage !== "none" && /url\(/.test(cs.backgroundImage)) return "foto";
      // Botones y links que se pintan en el hover con una capa propia (el azul que baja en el botón base): esa capa,
      // y no el fondo del elemento, es lo que queda detrás del cursor.
      if (n.matches(TOCA)) for (var q = 0; q < 2; q++) {
        var ps = getComputedStyle(n, q ? "::after" : "::before");
        if (ps.content === "none" || ps.content === "normal") continue;
        var pp = rgb(ps.backgroundColor);
        if (pp && pp.a > .6 && parseFloat(ps.opacity) > .6) return pp;
      }
      var p = rgb(cs.backgroundColor);
      // Vidrio (la barra): manda su color, aunque sea translúcido; si es casi transparente, es como una foto.
      if (cs.backdropFilter && cs.backdropFilter !== "none" || cs.webkitBackdropFilter && cs.webkitBackdropFilter !== "none")
        return p && p.a > .2 ? { r: p.r, g: p.g, b: p.b, a: 1, vidrio: true } : "foto";
      if (p && p.a > .6) return p;
    }
    return rgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 254, b: 239, a: 1 };
  }
  function pintar(el) {
    // Modo blanco: en fondos lisos el color lo resuelve la fusión; sobre fotos, video y el menú la fusión da casi el
    // mismo tono que hay abajo y el cursor desaparece, así que ahí pasa a vidrio. Solo se mira si hay foto, sin contraste.
    if (blanco) {
      // Con ícono también va de vidrio: invertido, el ícono se leería mal sobre un botón de color.
      var b = el.closest(MENU) || CON_ICONO[variante] ? "foto" : fondo(el), fb = b === "foto" || !!b.vidrio;
      raiz.classList.toggle("pf-cur--blanco", !fb);
      if (fb !== fotoAct) { fotoAct = fb; raiz.classList.toggle("pf-cur--foto", fb); }
      var t = getComputedStyle(el).getPropertyValue("--tiza").trim() || "#FFFEEF";
      if (fb && t !== colorAct) { colorAct = t; raiz.style.setProperty("--pf-cur-c", t); }
      return;
    }
    var cs = getComputedStyle(el);
    var tiza = cs.getPropertyValue("--tiza").trim() || "#FFFEEF", tinta = cs.getPropertyValue("--ink").trim() || "#0A1E4A";
    var c = cs.getPropertyValue("--sel-fondo").trim() || cs.getPropertyValue("--pe-1").trim() || cs.getPropertyValue("--azul").trim() || "#003DA5";
    // En el menú (la barra y su cajón) va siempre de vidrio, sin el color de la sección. Con ícono también: suele
    // estar sobre fotos o piezas de color (botones, cuadrados de los ODS), y en tiza el ícono se lee en todas.
    var bg = el.closest(MENU) || CON_ICONO[variante] ? "foto" : fondo(el), foto = bg === "foto" || !!bg.vidrio;
    if (bg === "foto") c = tiza;
    else {
      var pc = rgb(c);
      if (pc && bg && contraste(pc, bg) < 2.2) c = contraste(rgb(tiza), bg) >= contraste(rgb(tinta), bg) ? tiza : tinta;
    }
    if (foto !== fotoAct) { fotoAct = foto; raiz.classList.toggle("pf-cur--foto", foto); }
    if (c !== colorAct) { colorAct = c; raiz.style.setProperty("--pf-cur-c", c); }
  }

  // --- Clic: el punto se aprieta y suelta una onda ---
  addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    raiz.classList.add("pf-cur--apretado");
    pendiente = true; despertar();
    if (variante === "copiar") {
      raiz.classList.add("pf-cur--copiado");
      clearTimeout(raiz._copiado);
      raiz._copiado = setTimeout(function () { raiz.classList.remove("pf-cur--copiado"); }, 1400);
    }
    if (variante === "texto" || variante === "oculto" || variante === "arrastrar") return;
    var onda = document.createElement("div");
    onda.className = "pf-cur__onda";
    onda.style.translate = px + "px " + py + "px";
    var anillo = document.createElement("i");
    onda.appendChild(anillo);
    raiz.appendChild(onda);
    var p = med.punto, fin = p * 7;
    // Se abre rápido y frena (la forma) mientras se apaga parejo (la opacidad): así se ve la onda entera.
    var dur = quieto.matches ? 300 : 650;
    anillo.animate([
      { width: p + "px", height: p + "px", borderWidth: p / 2 + "px" },
      { width: fin + "px", height: fin + "px", borderWidth: "1px" }
    ], { duration: dur, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "forwards" });
    var anim = anillo.animate([{ opacity: 1 }, { opacity: .85, offset: .3 }, { opacity: 0 }], { duration: dur, easing: "ease-in", fill: "forwards" });
    anim.onfinish = function () { onda.remove(); };
  });
  function soltar() { raiz.classList.remove("pf-cur--apretado"); pendiente = true; despertar(); }
  addEventListener("pointerup", soltar);
  addEventListener("pointercancel", soltar);
})();
