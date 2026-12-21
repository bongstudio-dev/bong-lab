/* Paso del hero a la grilla con el scroll. Lo mueve el navegador (animation-timeline, en superhero.css); acá solo se mide:
   - el renglón de cada palabra de los textos con revelado (--l) y el alto de la barra (--pf-barra-h), como la plantilla E;
   - dónde queda la tarjeta central: el recorte del hero (--sh-recorte) y cómo se achica la foto para cubrirla (--sh-foto).
   Se vuelve a medir solo si cambia el tamaño. La barra toma su fondo cuando una marca de la sección pasa debajo de ella.
   Scroll suave (Lenis, en portada-eje/vendor/) con mouse y trackpad; con el dedo y con movimiento reducido, el nativo. */
(function () {
  "use strict";
  var SH = window.PF_SH || (window.PF_SH = {});
  var d = document.documentElement, barra = document.getElementById("pf-top") || document.querySelector(".pf-barra");
  var sup = document.querySelector(".sh-super"), fija = sup.querySelector(".sh-fija");
  var central = sup.querySelector('.sh-tarjeta[data-pos="c"]');
  var textos = [].slice.call(document.querySelectorAll(".pq-rv"));
  var lenis = null;

  function renglones() {
    textos.forEach(function (el) {
      var l = -1, top = -1e9;
      [].forEach.call(el.querySelectorAll(".pq-rv__w"), function (w) {
        var y = w.offsetTop; if (Math.abs(y - top) > 2) { l++; top = y; } w.style.setProperty("--l", l);
      });
    });
  }
  function hero() {
    if (!d.classList.contains("sh-mueve")) return;
    var rf = fija.getBoundingClientRect(), rc = central.getBoundingClientRect();
    var W = fija.offsetWidth, H = fija.offsetHeight, x = rc.left - rf.left, y = rc.top - rf.top, w = rc.width, h = rc.height;
    var k = Math.max(w / W, h / H);
    sup.style.setProperty("--sh-recorte", [y, W - x - w, H - y - h, x].map(function (v) { return v.toFixed(2) + "px"; }).join(" "));
    sup.style.setProperty("--sh-foto", "translate(" + (x + w / 2 - k * W / 2).toFixed(2) + "px," + (y + h / 2 - k * H / 2).toFixed(2) + "px) scale(" + k.toFixed(5) + ")");
  }
  var tam = "";
  function medir(forzar) {
    var t = innerWidth + "x" + innerHeight;
    if (!forzar && t === tam) return;
    tam = t;
    if (barra) d.style.setProperty("--pf-barra-h", barra.offsetHeight + "px");
    renglones(); hero();
  }
  medir(true);
  addEventListener("resize", function () { medir(false); if (lenis && lenis.resize) lenis.resize(); });
  addEventListener("load", function () { medir(true); });
  if (document.fonts) document.fonts.ready.then(function () { medir(true); });

  // La barra toma su fondo cuando la marca pasa debajo de ella (con movimiento, apenas el hero se achica).
  var marca = sup.querySelector(".sh-marca");
  if (barra && marca && "IntersectionObserver" in window) new IntersectionObserver(function (en) {
    var x = en[en.length - 1];
    barra.classList.toggle("pf-barra--solida", !x.isIntersecting && x.boundingClientRect.top < innerHeight / 2);
  }, { rootMargin: "-" + barra.offsetHeight + "px 0px 0px 0px" }).observe(marca);

  if (SH.quieto) return;

  if (window.Lenis) { lenis = SH.lenis = new Lenis({ autoRaf: false }); if (SH.loader) lenis.stop(); }
  function cuadro(t) { lenis.raf(t); requestAnimationFrame(cuadro); }
  if (lenis) requestAnimationFrame(cuadro);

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
  if (SH.fin) SH.fin.then(function () { medir(true); requestAnimationFrame(profundidad); });
  else requestAnimationFrame(profundidad);
})();
