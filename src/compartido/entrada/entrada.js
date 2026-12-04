/* Entrada del catálogo: parte los textos de la cabecera en palabras, espera a que la persiana empiece a irse y arranca.
   Al terminar saca las clases; las palabras quedan partidas, porque al volver a unirlas el navegador puede cortar las líneas en otro lado. Los tiempos están en entrada.css. */
(function () {
  var d = document.documentElement;
  if (!d.classList.contains("pr-entrada")) return;
  var textos = [].slice.call(document.querySelectorAll("#pf-cab h1, #pf-cab p"));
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
  });
  function terminar() {
    history.scrollRestoration = "auto";
    d.classList.remove("pr-entrada", "pr-entrada--va", "pr-entrada--persiana");
  }
  function arrancar() {
    d.classList.add("pr-entrada--va");
    Promise.all(document.getAnimations().filter(function (a) { return /^en-/.test(a.animationName || ""); })
      .map(function (a) { return a.finished; })).then(terminar, terminar);
  }
  if (d.classList.contains("pf-tr-tapa")) {
    d.classList.add("pr-entrada--persiana");
    var o = new MutationObserver(function () { if (!d.classList.contains("pf-tr-tapa")) { o.disconnect(); arrancar(); } });
    o.observe(d, { attributes: true, attributeFilter: ["class"] });
  } else {
    // Sin persiana: con las fuentes listas, o a los 600 ms.
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 600); })])
      .then(function () { requestAnimationFrame(function () { requestAnimationFrame(arrancar); }); });
  }
})();
