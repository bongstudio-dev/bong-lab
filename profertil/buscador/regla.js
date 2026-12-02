/* La regla de búsqueda del sitio, una sola para el buscador de la barra (alcance.js) y las listas (Biblioteca, Finanzas,
   Novedades, Sala de prensa, Productos). Así "Ver los N" lleva a una lista con los mismos N.
   Va sin defer y antes que los scripts de la página: una lista puede abrir con la búsqueda hecha (#q=texto). */
(function () {
  "use strict";
  function plano(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // La regla de búsqueda de todo el sitio: tienen que estar todas las palabras, en cualquier orden, sin importar tildes ni
  // mayúsculas. "balance 2025" encuentra "Balance anual 2025". Las palabras de enlace no cuentan, salvo que no haya otra.
  var ENLACE = /^(a|al|con|de|del|e|el|en|la|las|lo|los|o|para|por|un|una|y)$/;
  function terminos(q) {
    var ts = plano(q).split(/[\s,;"“”«»]+/).filter(Boolean), con = ts.filter(function (t) { return !ENLACE.test(t); });
    return con.length ? con : ts;
  }
  // texto: ya en minúsculas y sin tildes. Sin nada escrito, coincide todo.
  function coincide(texto, q) { return terminos(q).every(function (t) { return texto.indexOf(t) !== -1; }); }

  // Marca cada palabra buscada sin importar tildes ni mayúsculas, sobre el texto original.
  function resaltar(texto, q) {
    var ts = terminos(q);
    if (!ts.length) return esc(texto);
    var norm = "", i, j;
    for (i = 0; i < texto.length; i++) norm += plano(texto[i]).charAt(0) || texto[i];
    var marca = new Array(texto.length);
    ts.forEach(function (t) {
      var at = 0;
      while ((at = norm.indexOf(t, at)) !== -1) { for (j = at; j < at + t.length; j++) marca[j] = true; at += t.length; }
    });
    var out = "", dentro = false;
    for (i = 0; i < texto.length; i++) {
      if (marca[i] && !dentro) { out += "<mark>"; dentro = true; }
      if (!marca[i] && dentro) { out += "</mark>"; dentro = false; }
      out += esc(texto[i]);
    }
    return out + (dentro ? "</mark>" : "");
  }

  window.PF_BUSCA = { plano: plano, esc: esc, terminos: terminos, coincide: coincide, resaltar: resaltar };
})();
