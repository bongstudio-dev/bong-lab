/* Entrada de la página: corre en el head, antes de pintar, y decide si la página se arma al llegar (entrada.css y entrada.js).
   Se arma al llegar a la sección: desde una portada, desde otra sección o entrando directo. No se arma al moverse adentro de la
   sección, al volver con el botón del navegador, al recargar ni con movimiento reducido. CON_HASH: las páginas donde el # solo elige
   una solapa; en las demás el # baja hasta la hoja y la cabecera no se ve. */
(function () {
  var CON_HASH = "__HASH__" === "si", d = document.documentElement, nav = performance.getEntriesByType("navigation")[0];
  if (nav && nav.type !== "navigate") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (location.hash && (!CON_HASH || location.hash.indexOf("=") > 0)) return;
  if (!d.classList.contains("pf-tr-tapa") && document.referrer && PF_TR.interna(document.referrer, location.href)) return;
  d.classList.add("pf-entrada");
})();
