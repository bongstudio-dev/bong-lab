/* Corre en el head, antes de pintar: decide si va el loader.
   Va en la primera visita, o siempre con ?ver en la dirección. Con movimiento reducido no hay loader ni scroll animado:
   el hero y la grilla quedan armados. Sin animation-timeline (lo que mueve el scroll) también quedan armados, después
   de la entrada. */
(function () {
  var d = document.documentElement, quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ver = new URLSearchParams(location.search).has("ver"), visto = false;
  try { visto = !!localStorage.getItem("pf-superhero-visto"); } catch (e) {}
  var loader = !quieto && (ver || !visto);
  d.dataset.sh = loader ? "loader" : "listo";
  if (!quieto && window.CSS && CSS.supports("animation-timeline: view()")) d.classList.add("sh-mueve");
  // Con el loader, la página arranca arriba aunque el navegador quiera volver a donde estaba.
  if (loader && "scrollRestoration" in history) history.scrollRestoration = "manual";
  window.PF_SH = { loader: loader, quieto: quieto };
})();
