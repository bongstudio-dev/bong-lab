/* Cortes de línea: un solo criterio para todos los textos.
   Una palabra corta (artículo, preposición, posesivo, conjunción) no queda colgada al final de una línea: va junto a la
   palabra que sigue. No fija saltos: el texto se reacomoda solo en cada ancho. El reparto entre líneas lo da el CSS:
   text-wrap balance en títulos y bajadas cortas, pretty en párrafos.

   CORTES.juntar(elemento) sirve con texto común y con texto ya partido por el Revelado con scroll (.pf-sr__w).
   CORTES.marcar(html) hace lo mismo sobre un texto antes de ponerlo en la página: lo usan las listas y tarjetas que arma
   un script y, en el build, src/middleware.mjs, que lo aplica a los títulos y párrafos de todas las páginas.
   Para un caso puntual ("ISO 9001") alcanza un espacio duro (&nbsp;) entre las dos palabras.
   El estilo (.pf-juntas) está en base.css. */
(function () {
  // SIEMPRE: en cualquier pantalla. ANCHAS: solo desde 761 px; en una columna angosta dejarían líneas muy cortas.
  var SIEMPRE = "a al de del e el en la lo mi o se si su tu u un y";
  var ANCHAS = "con las los más nos para por que sin sus tus una";
  var NIVEL = {};
  SIEMPRE.split(" ").forEach(function (p) { NIVEL[p] = 1; });
  ANCHAS.split(" ").forEach(function (p) { NIVEL[p] = 2; });
  // Con un signo pegado ("con,") la palabra no está en la lista: ahí sí se puede cortar.
  function nivel(palabra) { return NIVEL[palabra.trim().replace(/^[¿¡(“"]+/, "").toLowerCase()] || 0; }

  function caja(n) {
    var s = document.createElement("span");
    s.className = n === 2 ? "pf-juntas pf-juntas--anchas" : "pf-juntas";
    return s;
  }
  // items: [{ nodo, n }], cada palabra con su nodo. Se arma de atrás para adelante: "para tu gestión" queda como
  // para + (tu + gestión), y en una pantalla angosta se suelta solo "para".
  function unir(items) {
    for (var i = items.length - 2; i >= 0; i--) {
      if (!items[i].n) continue;
      var a = items[i].nodo, b = items[i + 1].nodo;
      if (a.parentNode !== b.parentNode) continue;
      var s = caja(items[i].n); a.parentNode.insertBefore(s, a);
      while (s.nextSibling && s.nextSibling !== b) s.appendChild(s.nextSibling);
      s.appendChild(b);
      items[i].nodo = s;
    }
  }

  // fijas: posiciones de las palabras que llevaban un espacio duro detrás, si el partido en palabras lo perdió.
  function juntar(el, fijas) {
    var ws = el.querySelectorAll(".pf-sr__w");
    if (ws.length) {
      return unir([].map.call(ws, function (w, i) { return { nodo: w, n: fijas && fijas.indexOf(i) >= 0 ? 1 : nivel(w.textContent) }; }));
    }
    if (el.querySelector(".pf-juntas")) return;
    var textos = [], t, r = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while ((t = r.nextNode())) textos.push(t);
    textos.forEach(function (t) {
      var items = [], f = document.createDocumentFragment();
      t.data.split(/([ \n\t]+)/).forEach(function (p) {
        if (!p) return;
        var nodo = document.createTextNode(p); f.appendChild(nodo);
        if (p.trim()) items.push({ nodo: nodo, n: nivel(p) });
      });
      t.parentNode.replaceChild(f, t);
      unir(items);
      el.normalize();
    });
  }

  // html: texto ya escapado, con o sin etiquetas adentro (<mark>, <a>). No junta palabras de los dos lados de una etiqueta.
  function marcar(html) {
    return String(html).split(/(<[^>]*>)/).map(function (parte, i) {
      if (i % 2) return parte;
      var t = parte.split(/([ \n\t]+)/), salida = "", hay = false;   // palabras en los pares, espacios en los impares
      for (var k = t.length - 1; k >= 0; k -= 2) {
        var n = k + 2 < t.length && t[k + 2] ? nivel(t[k]) : 0;
        // Lo que sigue hasta el primer corte posible ya está armado adelante: la caja abre acá y cierra donde cerraba.
        if (n) { salida = { abre: n, txt: t[k] + t[k + 1], sigue: salida }; hay = true; }
        else salida = { txt: t[k] + (k + 1 < t.length ? t[k + 1] : ""), sigue: salida };
      }
      if (!hay) return parte;
      var r = "", cierra = 0;
      for (var x = salida; x; x = x.sigue) {
        if (x.abre) { r += '<span class="pf-juntas' + (x.abre === 2 ? " pf-juntas--anchas" : "") + '">' + x.txt; cierra++; continue; }
        var m = /^(\S*)(\s*)$/.exec(x.txt);
        r += m[1]; while (cierra) { r += "</span>"; cierra--; } r += m[2];
      }
      return r;
    }).join("");
  }

  window.CORTES = { juntar: juntar, marcar: marcar };
})();
