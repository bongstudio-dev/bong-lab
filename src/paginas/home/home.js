// Home: fotos del hero, foto de los desplegables, carrusel de la Biblioteca y las dos mitades del cierre.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");
  function mostrar(lista, i) { lista.forEach(function (x, k) { x.classList.toggle("hm-va", k === i); }); }

  // Hero: una foto cada 4,5 s, solo si se ve; el botón las pausa. Con movimiento reducido arranca en pausa.
  var fotos = $$(".hm-hero__fotos picture"), pausa = $(".hm-pausa"), va = 0, reloj = 0, aLaVista = true, parado = quieto.matches;
  function marchar() {
    clearInterval(reloj);
    pausa.setAttribute("aria-pressed", parado); pausa.setAttribute("aria-label", parado ? "Reanudar las fotos" : "Pausar las fotos");
    if (!parado && aLaVista) reloj = setInterval(function () { va = (va + 1) % fotos.length; mostrar(fotos, va); }, 4500);
  }
  pausa.addEventListener("click", function () { parado = !parado; marchar(); });
  new IntersectionObserver(function (e) { aLaVista = e[e.length - 1].isIntersecting; marchar(); }).observe($(".hm-hero"));

  // La barra va transparente sobre el hero y en azul desde que el hero termina.
  var barra = $("#pf-top");
  new IntersectionObserver(function (e) { var x = e[e.length - 1]; barra.classList.toggle("pf-barra--solida", !x.isIntersecting && x.boundingClientRect.top < 0); }, { rootMargin: "-90px 0px 0px 0px" }).observe($(".hm-hero"));

  // Desplegables: la foto acompaña al tema abierto.
  var ejes = $$(".hm-ejes__foto img");
  $$(".hm-ejes .pf-dp__item").forEach(function (d, i) { d.addEventListener("toggle", function () { if (d.open) mostrar(ejes, i); }); });

  // Carrusel: las flechas avanzan una tarjeta; en las puntas se apagan.
  var tira = $("#hm-tira"), flechas = $$("[data-mueve]");
  function puntas() {
    var fin = tira.scrollWidth - tira.clientWidth - 4;
    flechas[0].disabled = tira.scrollLeft < 4; flechas[1].disabled = tira.scrollLeft > fin;
  }
  flechas.forEach(function (b) { b.addEventListener("click", function () {
    tira.scrollBy({ left: b.dataset.mueve * (tira.children[1].offsetLeft - tira.children[0].offsetLeft), behavior: quieto.matches ? "auto" : "smooth" });
  }); });
  tira.addEventListener("scroll", puntas, { passive: true });

  // Mitades: se cierran en los primeros tres cuartos del recorrido y quedan juntas el resto.
  var junta = $(".hm-junta"), fija = $(".hm-junta__fija"), pedido = 0;
  function cerrar() {
    pedido = 0;
    var r = junta.getBoundingClientRect(), alto = innerHeight;
    if (r.bottom < 0 || r.top > alto) return;
    fija.style.setProperty("--p", quieto.matches ? 1 : Math.min(1, Math.max(0, -r.top / ((r.height - alto) * .75))).toFixed(4));
  }
  function pedir() { if (!pedido) pedido = requestAnimationFrame(cerrar); }
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", function () { pedir(); puntas(); });
  cerrar(); puntas();
})();
