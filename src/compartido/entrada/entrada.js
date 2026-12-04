/* Entrada de la página: parte los textos de la cabecera en palabras, espera a que la persiana empiece a irse y arranca.
   Al terminar saca las clases; las palabras quedan partidas, porque al volver a unirlas el navegador puede cortar las líneas en otro lado. Los tiempos están en entrada.css. */
(function () {
  var d = document.documentElement;
  if (!d.classList.contains("pf-entrada")) return;
  var textos = [].slice.call(document.querySelectorAll("#pf-cab h1, #pf-cab h1 ~ p"));
  textos.forEach(function (el) {
    var i = 0, t, lista = [], r = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while ((t = r.nextNode())) lista.push(t);
    lista.forEach(function (t) {
      var f = document.createDocumentFragment();
      t.data.split(/(\s+)/).forEach(function (w) {
        if (!w.trim()) { f.appendChild(document.createTextNode(w)); return; }
        var s = document.createElement("span");
        s.className = "en-p"; s.style.setProperty("--i", i++); s.textContent = w; f.appendChild(s);
      });
      t.parentNode.replaceChild(f, t);
    });
    // Un título o una bajada largos tardan lo mismo que uno corto: se acorta el paso entre palabras.
    var esTitulo = el.tagName === "H1", paso = Math.min(esTitulo ? 90 : 11, (esTitulo ? 270 : 340) / Math.max(1, i));
    el.style.setProperty(esTitulo ? "--en-paso-t" : "--en-paso", paso.toFixed(1) + "ms");
  });
  function terminar() {
    d.classList.remove("pf-entrada", "pf-entrada--va", "pf-entrada--persiana");
    dispatchEvent(new Event("resize"));   // lo que se mide con la hoja en movimiento (la fila de herramientas) se vuelve a medir
  }
  function arrancar() {
    if (scrollY > 40) return terminar();
    d.classList.add("pf-entrada--va");
    Promise.allSettled(document.getAnimations().filter(function (a) { return /^en-/.test(a.animationName || ""); })
      .map(function (a) { return a.finished; })).then(terminar);
  }
  if (d.classList.contains("pf-tr-tapa")) {
    d.classList.add("pf-entrada--persiana");
    var o = new MutationObserver(function () { if (!d.classList.contains("pf-tr-tapa")) { o.disconnect(); arrancar(); } });
    o.observe(d, { attributes: true, attributeFilter: ["class"] });
  } else {
    // Sin persiana: con las fuentes listas, o a los 600 ms.
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 600); })])
      .then(function () { requestAnimationFrame(function () { requestAnimationFrame(arrancar); }); });
  }
})();
