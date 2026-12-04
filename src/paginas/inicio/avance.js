/* La barra de avance: con el mouse o el foco sobre un tramo se asoma su ventana; con un clic queda abierta y se pueden usar sus enlaces.
   Se cierra con otro clic en el tramo, con Cerrar, con Escape o haciendo clic afuera. Mientras hay una fija, el hover no abre otra. */
(function () {
  var barra = document.querySelector(".in-av__barra");
  if (!barra) return;
  var etapas = [].slice.call(barra.querySelectorAll(".in-av__etapa")), fija = null;
  function pintar(abierta) {
    etapas.forEach(function (e) {
      e.classList.toggle("es-abierta", e === abierta);
      e.classList.toggle("es-fija", e === fija);
      e.querySelector(".in-av__tramo").setAttribute("aria-expanded", String(e === abierta));
    });
  }
  function fijar(e) { fija = e; pintar(e); }
  etapas.forEach(function (e) {
    var tramo = e.querySelector(".in-av__tramo");
    e.addEventListener("pointerenter", function (v) { if (v.pointerType === "mouse" && !fija) pintar(e); });
    e.addEventListener("pointerleave", function (v) { if (v.pointerType === "mouse" && !fija) pintar(null); });
    tramo.addEventListener("focus", function () { if (!fija && tramo.matches(":focus-visible")) pintar(e); });
    e.addEventListener("focusout", function (v) { if (!fija && !e.contains(v.relatedTarget)) pintar(null); });
    tramo.addEventListener("click", function () { fijar(fija === e ? null : e); });
    e.querySelector(".in-av__cerrar").addEventListener("click", function () { fijar(null); tramo.focus({ preventScroll: true }); pintar(null); });
  });
  document.addEventListener("click", function (v) { if (fija && !fija.contains(v.target)) fijar(null); });
  document.addEventListener("keydown", function (v) {
    if (v.key !== "Escape") return;
    var f = fija; fijar(null);
    if (f && f.contains(document.activeElement)) { f.querySelector(".in-av__tramo").focus({ preventScroll: true }); pintar(null); }
  });
})();
