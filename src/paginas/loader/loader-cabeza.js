/* Corre en el head, antes de pintar: decide si va el loader y con qué variante.
   Va solo en la primera visita. No va con movimiento reducido ni si se llega con la persiana desde otra página. */
(function () {
  var d = document.documentElement, q = new URLSearchParams(location.search).get("loader");
  var v = q === "a" || q === "b" ? q : "c", clave = "pf-loader-visto-" + v, visto = false, llega = null;
  try { visto = !!localStorage.getItem(clave); llega = sessionStorage.getItem("pf-tr-llega"); } catch (e) {}
  if (q !== null) d.classList.add("ld-prueba");      // con ?loader= en la dirección se ven los controles para comparar
  window.PF_LOADER = { v: v, clave: clave };
  if (visto || llega || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.classList.add("ld-va");
})();
