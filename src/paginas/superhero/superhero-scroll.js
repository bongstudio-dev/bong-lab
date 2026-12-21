/* Paso del hero a la grilla con el scroll.
   La sección mide tres pantallas y su contenido queda fijo mientras se recorre. El avance p (0 a 1) sale del scroll
   actual, así una recarga a mitad de camino queda donde estaba. Con p, el hero se achica hasta el lugar de la tarjeta
   central (la foto adentro mantiene su proporción y redondea las esquinas) y las otras cuatro fotos suben escalonadas.
   El avance queda en la variable --sh-p de la sección, para ajustar a mano.
   Scroll suave (Lenis, en portada-eje/vendor/) con mouse y trackpad; con el dedo y con movimiento reducido, el nativo. */
(function () {
  "use strict";
  var SH = window.PF_SH || (window.PF_SH = {});
  var barra = document.querySelector(".pf-barra"), sup = document.querySelector(".sh-super");
  var fija = sup.querySelector(".sh-fija"), hero = sup.querySelector(".sh-hero"), mascara = hero.querySelector(".sh-mascara");
  var h1 = hero.querySelector("h1"), central = sup.querySelector('.sh-tarjeta[data-pos="c"]');
  var tarjetas = [].slice.call(sup.querySelectorAll('.sh-tarjeta:not([data-pos="c"])')).map(function (el) { return { el: el, orden: +el.dataset.orden || 0 }; });

  function barraSolida(si) { if (barra) barra.classList.toggle("pf-barra--solida", si); }

  // Sin movimiento: todo armado; la barra se pinta al dejar el hero.
  if (SH.quieto) {
    var alScroll = function () { barraSolida(scrollY > hero.offsetHeight * 0.6); };
    addEventListener("scroll", alScroll, { passive: true }); alScroll();
    return;
  }

  var lenis = null;
  if (window.Lenis) { lenis = SH.lenis = new Lenis({ autoRaf: false }); if (SH.loader) lenis.stop(); }

  function bezier(x1, y1, x2, y2) {
    function c(a, b, t) { return ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var k = 0; k < 30; k++) { t = (lo + hi) / 2; if (c(x1, x2, t) < x) lo = t; else hi = t; }
      return c(y1, y2, t);
    };
  }
  var LATIGAZO = bezier(0.1, 0, 0.15, 1);        // el hero: curva de la casa, 10/85
  var SUBE = bezier(0.23, 1, 0.32, 1);           // las tarjetas
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function mezcla(a, b, x) { return a + (b - a) * x; }

  // ── Medidas en reposo: la caja fija y el lugar de la tarjeta central adentro.
  var top, recorrido, W, H, C, radio;
  function medir() {
    var rf = fija.getBoundingClientRect(), rc = central.getBoundingClientRect();
    top = sup.getBoundingClientRect().top + scrollY;
    recorrido = Math.max(1, sup.offsetHeight - innerHeight);
    W = fija.offsetWidth; H = fija.offsetHeight;
    C = { x: rc.left - rf.left, y: rc.top - rf.top, w: rc.width, h: rc.height };
    radio = parseFloat(getComputedStyle(sup).getPropertyValue("--sh-radio")) || 24;
    ultimo = -1;
  }

  var activo = !SH.loader, ultimo = -1;
  function pintar() {
    var p = clamp((scrollY - top) / recorrido);
    if (Math.abs(p - ultimo) < 1e-5) return;
    ultimo = p;
    sup.style.setProperty("--sh-p", p.toFixed(4));
    // Hero: de pantalla completa al lugar de la central.
    var e = LATIGAZO(clamp(p / 0.75));
    var sx = mezcla(1, C.w / W, e), sy = mezcla(1, C.h / H, e), k = Math.max(sx, sy), r = radio * e;
    mascara.style.transform = e ? "translate(" + C.x * e + "px," + C.y * e + "px) scale(" + sx + "," + sy + ")" : "";
    mascara.style.clipPath = r > 0.01 ? "inset(0 round " + (r / sx).toFixed(2) + "px / " + (r / sy).toFixed(2) + "px)" : "";
    var foto = mascara.firstElementChild;   // la foto (o el lienzo con profundidad) conserva su proporción
    foto.style.transform = e ? "translate(" + W * (sx - k) / (2 * sx) + "px," + H * (sy - k) / (2 * sy) + "px) scale(" + k / sx + "," + k / sy + ")" : "";
    h1.style.opacity = 1 - clamp(p / 0.3);
    // Las otras fotos suben escalonadas.
    for (var i = 0; i < tarjetas.length; i++) {
      var t = tarjetas[i], s = SUBE(clamp((p - 0.25 - t.orden * 0.06) / 0.5));
      t.el.style.transform = s < 1 ? "translateY(" + (1 - s) * H + "px)" : "none";
    }
    barraSolida(p > 0.04 || scrollY > top + recorrido);   // en cuanto el hero se achica, la barra queda sobre el fondo claro
  }

  // Profundidad (portada-eje/profundidad.js): arranca cuando termina la entrada, porque subir las fotos a WebGL
  // frena unos cuadros. Mientras cada lienzo no dibuja, debajo queda la misma foto, así el cambio no se nota.
  function profundidad() {
    var l = document.getElementById("sh-profundidad");
    if (!l) return;
    [].forEach.call(sup.querySelectorAll(".pe-foto img"), function (img) {
      var u = img.currentSrc || (img.complete && img.src);
      if (u) img.closest(".pe-foto").style.backgroundImage = "url(\"" + u + "\")";
    });
    new MutationObserver(function (cambios) {
      cambios.forEach(function (c) {
        [].forEach.call(c.addedNodes, function (cv) {
          if (cv.tagName !== "CANVAS") return;
          new MutationObserver(function (m, obs) {   // el lienzo toma el tamaño de la foto justo antes de dibujarla
            obs.disconnect();
            requestAnimationFrame(function () { requestAnimationFrame(function () { cv.classList.add("sh-dibujado"); }); });
          }).observe(cv, { attributes: true, attributeFilter: ["width"] });
        });
      });
    }).observe(sup, { childList: true, subtree: true });
    var s = document.createElement("script"); s.src = l.href; document.body.appendChild(s);
  }

  function cuadro(t) {
    if (lenis) lenis.raf(t);
    if (activo) pintar();
    requestAnimationFrame(cuadro);
  }
  medir();
  addEventListener("resize", function () { medir(); if (lenis && lenis.resize) lenis.resize(); });
  addEventListener("load", medir);
  if (document.fonts) document.fonts.ready.then(medir);
  if (SH.fin) SH.fin.then(function () { medir(); activo = true; requestAnimationFrame(profundidad); });
  else requestAnimationFrame(profundidad);
  requestAnimationFrame(cuadro);
})();
