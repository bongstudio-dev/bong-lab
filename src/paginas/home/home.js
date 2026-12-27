// Home: fotos del hero, foto de los desplegables, carrusel de la Biblioteca y la Forma del cierre.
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

  // Cierre: la Forma arranca más grande que la pantalla, se recorta y sale por arriba; al final queda la foto entera.
  var junta = $(".hm-junta"), capa = $(".hm-junta__forma"), pedido = 0;
  var vb = capa.dataset.vb.split(" ").map(Number), trazo = capa.dataset.d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi);
  // El trazo de la Forma (coordenadas absolutas) a escala k y centrado en cx, cy.
  function escalar(k, cx, cy) {
    var c = "", i = 0;
    return trazo.map(function (t) {
      if (/^[a-z]$/i.test(t)) { c = t; i = 0; return t; }
      var y = c === "V" || (c !== "H" && i++ % 2);
      return (y ? (t - vb[1] - vb[3] / 2) * k + cy : (t - vb[0] - vb[2] / 2) * k + cx).toFixed(1);
    }).join(" ");
  }
  function cerrar() {
    pedido = 0;
    var r = junta.getBoundingClientRect(), alto = innerHeight;
    if (quieto.matches || r.bottom < 0 || r.top > alto) return;
    var p = Math.min(1, Math.max(0, -r.top / ((r.height - alto) * .88))), w = capa.clientWidth, h = capa.clientHeight;
    // Primero baja de tamaño, sin dejar de ser grande (en vertical, hasta que se ven las muescas a los lados); después sube hasta salir por arriba.
    var tapa = Math.max(w * 1.25 / vb[2], h * 1.05 / vb[3]), queda = Math.min(tapa, w > h ? Math.max(w * 1.02 / vb[2], h * .92 / vb[3]) : w * 1.14 / vb[2]);
    var a = Math.min(1, p / .5), b = Math.max(0, (p - .35) / .65);
    a = a * (2 - a); b = b * b * (3 - 2 * b);
    var k = tapa + (queda - tapa) * a;
    capa.style.clipPath = b < 1 ? 'path("' + escalar(k, w / 2, h / 2 - b * (h + vb[3] * k) / 2) + '")' : "inset(50%)";
  }
  function pedir() { if (!pedido) pedido = requestAnimationFrame(cerrar); }
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", function () { pedir(); puntas(); });
  cerrar(); puntas();
})();
