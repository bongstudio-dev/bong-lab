// Home: fotos del hero, foto de los desplegables, carrusel de la Biblioteca y la bola del cierre.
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

  // Cierre: la bola crece hasta ser la foto entera y empuja las palabras; después entra el texto.
  var junta = $(".hm-junta"), fija = $(".hm-junta__fija"), bola = $(".hm-junta__bola"), foto = $("picture", bola), texto = $(".hm-junta__txt"), palabras = $$(".hm-junta__palabra");
  var va01 = -1, antes = 0, pedido = 0;
  function tope(v) { return Math.min(1, Math.max(0, v)); }
  function suave(t) { return t * t * (3 - 2 * t); }
  // Rectángulo de w × h centrado en cx, cy, con las esquinas suavizadas de Figma (mismas cuentas que profertil/mascaras-p5).
  function squircle(cx, cy, w, h, r) {
    var x = cx - w / 2, y = cy - h / 2, m = Math.min(w, h) / 2;
    if (r < 1) return "M" + [x, y, "H", x + w, "V", y + h, "H", x, "Z"].join(" ");
    var g = Math.PI / 180, s = Math.max(0, Math.min(1, m / r - 1)), p = Math.min((1 + s) * r, m);
    var arco = Math.sin(45 * (1 - s) * g) * r * Math.SQRT2, c = r * Math.tan(22.5 * s * g) * Math.cos(45 * s * g), d = c * Math.tan(45 * s * g);
    var b = (p - arco - c - d) / 3, a = 2 * b, A = "a" + r + " " + r + " 0 0 1 ", t = a + b + c;
    return ["M", x + p, y, "H", x + w - p, "c", a, 0, a + b, 0, t, d, A, arco, arco, "c", d, c, d, b + c, d, t,
      "V", y + h - p, "c", 0, a, 0, a + b, -d, t, A, -arco, arco, "c", -c, d, -(b + c), d, -t, d,
      "H", x + p, "c", -a, 0, -(a + b), 0, -t, -d, A, -arco, -arco, "c", -d, -c, -d, -(b + c), -d, -t,
      "V", y + p, "c", 0, -a, 0, -(a + b), d, -t, A, arco, -arco, "c", c, -d, b + c, -d, t, -d, "Z"].join(" ");
  }
  function crecer(ahora) {
    pedido = 0;
    var r = junta.getBoundingClientRect(), w = fija.clientWidth, h = fija.clientHeight, meta = tope(-r.top / (r.height - h));
    // Sigue al scroll con un poco de inercia; fuera de pantalla va directo.
    var lejos = va01 < 0 || r.bottom < 0 || r.top > innerHeight, dt = Math.min(50, ahora - antes || 16); antes = ahora;
    va01 = lejos ? meta : va01 + (meta - va01) * (1 - Math.exp(-dt / 90));
    if (Math.abs(meta - va01) < .0005) va01 = meta; else pedir();
    var e = suave(tope((va01 - .04) / .6)), alto = h > w, chica = alto ? Math.min(w * .5, h * .3) : Math.min(w * .19, h * .42);
    var bw = chica + (w - chica) * e, bh = chica + (h - chica) * e, cy = h / 2 + 34 * (1 - e), aire = (alto ? 14 : w * .018) + 60 * e;
    bola.style.clipPath = e < 1 ? 'path("' + squircle(w / 2, cy, bw, bh, .32 * Math.min(bw, bh) * (1 - tope((e - .55) / .45))) + '")' : "none";
    // La foto acompaña el tamaño de la bola: chica se ve casi entera, no un recorte del medio.
    foto.style.transform = "translateY(" + (cy - h / 2) + "px) scale(" + Math.min(1.12 - .12 * e, Math.max(bw / w, bh / h) * (1.12 - .12 * e)) + ")";
    palabras.forEach(function (x, i) {
      var l = i ? 1 : -1;
      x.style.transform = alto ? "translateY(" + (cy - h / 2 + l * (bh / 2 + aire)) + "px)" : "translate(" + l * (bw / 2 + aire) + "px, " + (cy - h / 2) + "px)";
    });
    var t = suave(tope((va01 - .6) / .16));
    bola.style.setProperty("--velo", t); texto.style.opacity = t; texto.style.transform = "translateY(" + 28 * (1 - t) + "px)";
    texto.style.pointerEvents = t > .5 ? "" : "none";
  }
  function vivir() {
    junta.classList.toggle("hm-junta--viva", !quieto.matches); va01 = -1;
    if (quieto.matches) [bola, foto, texto].forEach(function (x) { x.removeAttribute("style"); }); else pedir();
  }
  function pedir() { if (!pedido && !quieto.matches) pedido = requestAnimationFrame(crecer); }
  quieto.addEventListener("change", vivir);
  // Con teclado: al llegar a los botones, el recorrido salta al final para que se vean.
  texto.addEventListener("focusin", function () { if (!quieto.matches && va01 < .76) scrollTo({ top: junta.getBoundingClientRect().bottom + scrollY - fija.clientHeight, behavior: "instant" }); });
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", function () { pedir(); puntas(); });
  vivir(); puntas();
})();
