/* Loader del superhero, por tiempo (2.4 s).
   Sobre la Tiza, el logo arma sus letras y su espiga mientras se achica, y tres Flores asoman desde abajo. La Tiza sube
   (el logo queda recortado por su borde), las Flores bajan y una Flor naranja crece desde el centro hasta cubrir la
   pantalla: adentro lleva la foto del hero. Una barra fina avanza arriba.
   Las medidas están en unidades de un cuadro de 1920 x 1080 y se pasan a píxeles con un factor que sigue al ancho.
   El reloj es el tiempo real: si la pestaña queda atrás, al volver la entrada ya terminó.
   Un toque, una tecla o la rueda llevan al final en 300 ms. */
(function () {
  "use strict";
  var d = document.documentElement, SH = window.PF_SH || (window.PF_SH = {});
  var listo = function () {};
  SH.fin = new Promise(function (ok) { listo = ok; });

  // La foto del hero entra cuando llegó (con su mapa de profundidad, si lo hay); mientras tanto la Flor es naranja.
  // La Flor naranja recorta el hero entero; la máscara de adentro queda para el recorte del scroll.
  var mascara = document.querySelector(".sh-hero"), foto = document.querySelector(".sh-foto");
  (function () {
    var img = foto.querySelector("img"), src = img.getAttribute("src"), s = foto.querySelector("source");
    if (img.decode) img.decode().catch(function () {});   // decodificada antes de que la Flor la muestre
    if (s && matchMedia(s.media).matches) src = s.getAttribute("srcset");
    function cargar(u) { return new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = function () { ok(); }; i.src = u; }); }
    Promise.all([cargar(src), cargar(src.replace(/\.(webp|jpe?g|png)$/i, ".depth.png"))]).then(function () {
      requestAnimationFrame(function () { requestAnimationFrame(function () { foto.classList.add("sh-cargada"); }); });
    });
  })();

  if (!SH.loader) { listo(); return; }

  // ── Para ajustar a mano: las tres Flores. x desde el centro del grupo; y hacia abajo (más grande, más abajo).
  //    Suben de y0 a y1 (de t0 a t1, en segundos), quedan quietas hasta "quieta" y bajan a y2 hasta t2.
  var FLORES = [
    { color: "#003DA5", x: -434, y0: 544.4, y1: 413.4, t0: -0.013, t1: 1.103, quieta: 1.8, y2: 586.4, t2: 2.08 },
    { color: "#2D8035", x: 52, y0: 457.4, y1: 326.4, t0: -0.08, t1: 0.92, quieta: 1.72, y2: 629.4, t2: 2.16 },
    { color: "#EABA2C", x: 534, y0: 541.4, y1: 410.4, t0: -0.03, t1: 1.17, quieta: 1.8, y2: 733.4, t2: 2.16 },
  ];
  var GRUPO = { x: 915.6, y: 868.7, escala: 0.69 };   // centro del grupo de Flores en el cuadro y escala de cada Flor
  var LOGO = { x: 985.6, y: 479.1, escala: 3.29, minCelu: 260 };  // centro del logo; ancho mínimo final en el celular (px)
  var FIN = 2.4;

  var FORMA = /*__FORMA__*/{};

  // ── Curvas: la de After con influencias de salida o y de entrada i (en %) es cubic-bezier(o, 0, 1 - i, 1).
  function bezier(x1, y1, x2, y2) {
    function c(a, b, t) { return ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; }
    function dc(a, b, t) { return 3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var t = x, k;
      for (k = 0; k < 8; k++) { var e = c(x1, x2, t) - x, s = dc(x1, x2, t); if (Math.abs(e) < 1e-6 || Math.abs(s) < 1e-6) break; t -= e / s; }
      if (!(t >= 0 && t <= 1) || Math.abs(c(x1, x2, t) - x) > 1e-4) { var lo = 0, hi = 1; for (k = 0; k < 40; k++) { t = (lo + hi) / 2; if (c(x1, x2, t) < x) lo = t; else hi = t; } }
      return c(y1, y2, t);
    };
  }
  function ae(o, i) { return bezier(o / 100, 0, 1 - i / 100, 1); }
  function lineal(x) { return x; }
  // Un tramo: de a a b entre t0 y t1 con la curva f; antes queda en a, después en b.
  function tramo(t, t0, t1, a, b, f) { var x = (t - t0) / (t1 - t0); x = x < 0 ? 0 : x > 1 ? 1 : x; return a + (b - a) * f(x); }

  var SUBE = ae(16, 100), BAJA = ae(32, 93);
  function florY(f, t) { return t < f.quieta ? tramo(t, f.t0, f.t1, f.y0, f.y1, SUBE) : tramo(t, f.quieta, f.t2, f.y1, f.y2, BAJA); }

  // Letras P R O F E R T I L: cada una aparece en su momento y sube 33 unidades del logo.
  var LETRAS = [0.025, 0.082, 0.14, 0.198, 0.256, 0.313, 0.371, 0.429, 0.496];
  var C_LETRA = ae(0, 97), C_ULTIMA = ae(14, 95);

  // Espiga: cada parte crece desde su pivote. Brote y hojas 3 además cambian de forma (vértices, tangentes de entrada y de salida).
  var BROTE = [
    { t: 0.443, v: [[685.235, 45.782], [681.53, 42.084], [681.444, 41.979], [677.562, 45.443], [681.511, 172.076]] },
    { t: 0.763, v: [[685.235, 45.782], [685.235, 0], [677.562, 0], [677.562, 45.443], [681.511, 172.076]] },
  ];
  BROTE.i = [[66.46, 70.927], [0, 0], [0, 0], [0, 0], [-60.931, -60.892]];
  BROTE.o = [[0, 0], [0, 0], [0, 0], [-13.991, 13.87], [0, 0]];
  BROTE.curvas = [ae(33.3, 33.3)];
  var HOJAS3 = [
    { t: -1.304, v: [[731.584, 618.575], [731.378, 618.677], [731.28, 618.682], [681.139, 616.994], [631.975, 615.746], [631.883, 615.884], [631.629, 615.951], [631.72, 616.26], [670.194, 641.012], [670.345, 661.137], [690.768, 661.137], [690.617, 641.238], [731.309, 618.838], [731.358, 618.687]],
      i: [[0, 0], [0, 0], [0, 0], [3.272, -26.612], [17.177, -17.353], [0, 0], [0, 0], [0, 0], [-18.891, 6.568], [0, 0], [0, 0], [0, 0], [-15.431, 26.948], [0, 0]],
      o: [[0, 0], [0, 0], [-13.353, -15.433], [-8.311, -25.276], [0, 0], [0, 0], [0, 0], [3.952, 26.45], [0, 0], [0, 0], [0, 0], [15.779, 4.548], [0, 0], [0, 0]] },
    { t: -0.984, v: [[769.508, 584.238], [769.302, 584.341], [769.204, 584.345], [681.139, 616.994], [595.868, 597.096], [595.587, 596.997], [595.333, 597.064], [595.377, 598.131], [670.194, 641.012], [670.345, 661.137], [690.768, 661.137], [690.617, 641.238], [769.232, 584.501], [769.282, 584.35]],
      i: [[0, 0], [0, 0], [0, 0], [3.272, -26.612], [17.177, -17.353], [0, 0], [0, 0], [0, 0], [-52.591, 3.169], [0, 0], [0, 0], [0, 0], [-10.9, 29.34], [0, 0]],
      o: [[0, 0], [0, 0], [-37.268, -14.722], [-3.272, -26.612], [0, 0], [0, 0], [0, 0], [14.02, 31.156], [0, 0], [0, 0], [0, 0], [57.685, -0.401], [0, 0], [0, 0]] },
    { t: -0.437, v: [[770.103, 339.064], [762.43, 339.064], [762.306, 339.425], [681.29, 410.691], [600.274, 339.425], [600.398, 339.064], [592.612, 339.064], [592.488, 345.627], [670.345, 434.709], [670.345, 661.137], [690.768, 661.137], [690.768, 434.935], [769.866, 345.739], [769.99, 339.176]] },
    { t: 0.029, v: [[770.092, 305.145], [762.306, 305.145], [762.306, 339.425], [681.29, 410.691], [600.274, 339.425], [600.274, 305.145], [592.488, 305.145], [592.488, 345.627], [670.345, 434.709], [670.345, 661.137], [690.768, 661.137], [690.768, 434.935], [769.866, 345.739], [769.866, 305.257]] },
  ];
  HOJAS3[2].i = HOJAS3[3].i = [[0, 0], [0, 0], [0, 0], [3.272, -26.612], [62.173, 5.638], [0, 0], [0, 0], [0, 0], [-74.02, -8.795], [0, 0], [0, 0], [0, 0], [0.677, 20.41], [0, 0]];
  HOJAS3[2].o = HOJAS3[3].o = [[0, 0], [0, 0], [-62.172, 5.638], [-3.272, -26.612], [0, 0], [0, 0], [0, 0], [-0.677, 20.41], [0, 0], [0, 0], [0, 0], [75.375, -8.232], [0, 0], [0, 0]];
  HOJAS3.curvas = [ae(16.7, 16.7), ae(100, 80.5), ae(100, 80.5)];

  function trazo(v, ti, to) {
    var n = v.length, s = "M" + v[0][0].toFixed(2) + " " + v[0][1].toFixed(2);
    for (var k = 0; k < n; k++) {
      var a = v[k], b = v[(k + 1) % n], oa = to[k], ib = ti[(k + 1) % n];
      s += "C" + (a[0] + oa[0]).toFixed(2) + " " + (a[1] + oa[1]).toFixed(2) + " " + (b[0] + ib[0]).toFixed(2) + " " + (b[1] + ib[1]).toFixed(2) + " " + b[0].toFixed(2) + " " + b[1].toFixed(2);
    }
    return s + "Z";
  }
  function mezcla(a, b, x) { return a.map(function (p, k) { return [p[0] + (b[k][0] - p[0]) * x, p[1] + (b[k][1] - p[1]) * x]; }); }
  function forma(keys, t) {
    var k = 0, n = keys.length;
    if (t >= keys[n - 1].t) k = n - 2; else while (k < n - 2 && t > keys[k + 1].t) k++;
    var a = keys[k], b = keys[k + 1], x = keys.curvas[k](Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))));
    return trazo(mezcla(a.v, b.v, x), mezcla(a.i || keys.i, b.i || keys.i, x), mezcla(a.o || keys.o, b.o || keys.o, x));
  }

  // ── Elementos
  var cargador = document.querySelector(".sh-loader"), tiza = cargador.querySelector(".sh-tiza"), logo = cargador.querySelector(".sh-logo");
  var barra = cargador.querySelector(".sh-barra"), flores = [].slice.call(cargador.querySelectorAll(".sh-flor"));
  var letras = [].slice.call(logo.querySelectorAll(".sh-letra")), iso = logo.querySelector(".sh-iso");
  var hojas1 = logo.querySelector(".sh-hojas1"), hojas2 = logo.querySelector(".sh-hojas2"), hojas3 = logo.querySelector(".sh-hojas3");
  var brote = logo.querySelector(".sh-brote"), tapa = logo.querySelector(".sh-tapa"), matte = logo.querySelector(".sh-matte");
  flores.forEach(function (f, k) { f.querySelector("path").setAttribute("fill", FLORES[k].color); });

  // ── Medidas: u pasa unidades del cuadro a px (sigue al ancho, sin achicarse de más en pantallas altas).
  var W, H, u, kLogo, sCubre;
  function dentro(px, py, poli) {
    var c = false;
    for (var a = 0, b = poli.length - 1; a < poli.length; b = a++) {
      var ya = poli[a][1], yb = poli[b][1];
      if ((ya > py) !== (yb > py) && px < (poli[b][0] - poli[a][0]) * (py - ya) / (yb - ya) + poli[a][0]) c = !c;
    }
    return c;
  }
  var POLI = (function () {   // la Forma como polígono, para saber cuánto tiene que crecer para cubrir la pantalla
    var p = [], v = FORMA.v, n = v.length;
    for (var k = 0; k < n; k++) {
      var a = v[k], b = v[(k + 1) % n], c1 = [a[0] + FORMA.o[k][0], a[1] + FORMA.o[k][1]], c2 = [b[0] + FORMA.i[(k + 1) % n][0], b[1] + FORMA.i[(k + 1) % n][1]];
      for (var j = 0; j < 24; j++) {
        var t = j / 24, m = 1 - t;
        p.push([m * m * m * a[0] + 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0] + t * t * t * b[0], m * m * m * a[1] + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t * t * t * b[1]]);
      }
    }
    return p;
  })();
  function cubre(s) {   // ¿la Forma a escala s (en px por unidad) cubre el rectángulo de la pantalla?
    for (var j = 0; j <= 16; j++) {
      var x = (j / 16 - 0.5) * W, y = (j / 16 - 0.5) * H;
      if (!dentro(x / s, -H / 2 / s, POLI) || !dentro(x / s, H / 2 / s, POLI) || !dentro(-W / 2 / s, y / s, POLI) || !dentro(W / 2 / s, y / s, POLI)) return false;
    }
    return true;
  }
  function medir() {
    W = innerWidth; H = innerHeight;
    u = Math.max(W / 1920, H / 1080 * 0.75);
    var finalLogo = 1427 * LOGO.escala * 0.07 * u;
    kLogo = W <= 760 && finalLogo < LOGO.minCelu ? LOGO.minCelu / finalLogo : 1;
    var lo = 0.5, hi = 80;
    for (var k = 0; k < 30; k++) { var m = (lo + hi) / 2; if (cubre(m)) hi = m; else lo = m; }
    sCubre = Math.max(9.35194, hi * 1.02 / u);
    tiza.style.top = -H + "px"; tiza.style.height = 2 * H + "px";
    barra.style.width = W * 1442.5 / 1920 + "px";
  }
  medir();
  addEventListener("resize", medir);

  // ── Un cuadro de la secuencia en el tiempo t (segundos).
  var C_LOGO = ae(0, 100), C_BARRA = ae(16, 100), C_TIZA = ae(88, 44), C_ISO = ae(59, 81), C_H3 = ae(72, 60), C_PLANTA = ae(3, 98), C_TAPA = ae(9, 96);
  function X(x) { return W / 2 + (x - 960) * u; }
  function escala(el, s, px, py) { el.setAttribute("transform", "translate(" + px + " " + py + ") scale(" + s + ") translate(" + -px + " " + -py + ")"); }
  function ver(el, si) { el.style.visibility = si ? "" : "hidden"; }
  function cuadro(t) {
    // Barra de avance
    var bx = tramo(t, 0, 2.15, 0, 1.33349, C_BARRA), by = tramo(t, 0, 2.15, 0.10261, 0.04261, C_BARRA);
    barra.style.transform = "translate(" + -2.455 * u + "px," + -1.365 * u + "px) scale(" + bx + "," + by * Math.max(u, 0.75) + ")";
    // Tiza: sube 1300 unidades (sobre 1080 de alto); su borde inferior arranca apenas debajo de la pantalla.
    var borde = H * (1106 - 1300 * tramo(t, 1.72, 2.2, 0, 1, C_TIZA)) / 1080, ty = borde - H;
    tiza.style.transform = "translateY(" + ty + "px)";
    tiza.style.visibility = t < 2.16 ? "" : "hidden";
    // Logo, quieto en la pantalla aunque la Tiza que lo recorta suba.
    var sl = Math.min(LOGO.escala * tramo(t, 0.003, 2.08, 0.15, 0.07, C_LOGO) * u * kLogo, W * 0.88 / 1427);
    var lx = X(LOGO.x) - 713.5 * sl, ly = H / 2 + (LOGO.y - 540) * u - 499.5 * sl + H - ty;
    logo.style.transform = "translate(" + lx + "px," + ly + "px) scale(" + sl + ")";
    ver(logo, t >= 0.003);
    for (var k = 0; k < 9; k++) {
      var l0 = LETRAS[k], dy = tramo(t, l0, l0 + 0.533, 33, 0, k === 8 ? C_ULTIMA : C_LETRA);
      letras[k].style.opacity = t >= l0 ? 1 : 0;
      letras[k].setAttribute("transform", "translate(0 " + dy + ")");
    }
    escala(iso, tramo(t, -0.304, 0.443, 0.45, 1, C_ISO), 712.462, 661.016);
    escala(hojas3, tramo(t, -0.304, 0.163, 15.395 / 30.395, 1, C_H3), 681.263, 661.137);
    hojas3.setAttribute("d", forma(HOJAS3, t));
    ver(hojas2, t >= 0.083); escala(hojas2, tramo(t, 0.083, 1.043, 0.76, 1, C_PLANTA), 681.261, 342.226);
    matte.setAttribute("height", 110.995 * tramo(t, 0.083, 1.056, 0.34835, 0, C_TAPA));
    ver(hojas1, t >= 0.13); escala(hojas1, tramo(t, 0.123, 1.083, 0.57, 1, C_PLANTA), 681.261, 248.412);
    ver(tapa, t >= 0.163);
    var tw = 41.514 * tramo(t, 0.163, 1.11, 4.84889, 4.73889, C_TAPA);
    tapa.setAttribute("x", 680.858 - tw / 2); tapa.setAttribute("width", tw);
    tapa.setAttribute("height", 110.995 * tramo(t, 0.163, 1.11, 0.56032, 0, C_TAPA));
    ver(brote, t >= 0.203); escala(brote, tramo(t, 0.203, 1.23, 0.58, 1, C_PLANTA), 681.797, 172.076);
    brote.setAttribute("d", forma(BROTE, t));
    // Flores
    var sf = GRUPO.escala * u;
    for (k = 0; k < 3; k++) {
      var f = FLORES[k], fx = X(GRUPO.x + f.x) - 482.4 * sf, fy = H + (GRUPO.y + florY(f, t) - 1080) * u - 500 * sf;
      flores[k].style.transform = "translate(" + fx + "px," + fy + "px) scale(" + sf + ")";
      ver(flores[k], t >= 0.02);
    }
    // Flor naranja: crece pareja (lineal) desde el centro, con la foto adentro.
    if (t >= 1.733) {
      var sn = tramo(t, 1.883, 2.367, 0.57194, sCubre, lineal) * u, cx = W / 2, cy = H / 2, v = FORMA.v, n = v.length;
      var p = "M" + (cx + v[0][0] * sn).toFixed(1) + " " + (cy + v[0][1] * sn).toFixed(1);
      for (k = 0; k < n; k++) {
        var a = v[k], b = v[(k + 1) % n], o = FORMA.o[k], i = FORMA.i[(k + 1) % n];
        p += "C" + [cx + (a[0] + o[0]) * sn, cy + (a[1] + o[1]) * sn, cx + (b[0] + i[0]) * sn, cy + (b[1] + i[1]) * sn, cx + b[0] * sn, cy + b[1] * sn].map(function (z) { return z.toFixed(1); }).join(" ");
      }
      mascara.style.clipPath = "path('" + p + "Z')";
    }
  }

  // ── Reloj. Saltar acelera lo que falta: llega al final en 300 ms con la curva de reposo.
  var t0 = null, salto = null, C_SALTO = ae(40, 40), terminado = false, EVENTOS = ["pointerdown", "keydown", "wheel", "touchstart"];
  function saltar() {
    if (terminado || salto || t0 === null) return;
    salto = { real: performance.now(), t: (performance.now() - t0) / 1000 };
  }
  function terminar() {
    if (terminado) return; terminado = true;
    cuadro(FIN);
    mascara.style.clipPath = "";
    d.dataset.sh = "listo";
    try { localStorage.setItem("pf-superhero-visto", "1"); } catch (e) {}
    // La entrada ya pasó: desde acá el navegador vuelve a recordar el scroll al recargar.
    if ("scrollRestoration" in history) history.scrollRestoration = "auto";
    EVENTOS.forEach(function (e) { removeEventListener(e, saltar, true); });
    if (SH.lenis) SH.lenis.start();
    listo();
  }
  function paso() {
    if (terminado) return;
    var ahora = performance.now(), t = (ahora - t0) / 1000;
    if (salto) { var x = (ahora - salto.real) / 300; t = x >= 1 ? FIN : salto.t + (FIN - salto.t) * C_SALTO(x); }
    if (t >= FIN) { terminar(); return; }
    cuadro(t);
    requestAnimationFrame(paso);
  }
  EVENTOS.forEach(function (e) { addEventListener(e, saltar, { capture: true, passive: true }); });
  cuadro(0);
  if (SH.lenis) SH.lenis.stop();
  // Arranca con las fuentes listas (como mucho, medio segundo): hasta ahí solo se ve la Tiza lisa, y el cambio de
  // fuentes ya no cae en medio de la secuencia.
  var fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fuentes, new Promise(function (ok) { setTimeout(ok, 500); })]).then(function () {
    requestAnimationFrame(function () {
      t0 = SH.t0 = performance.now();
      if (SH.lenis) SH.lenis.stop();
      paso();
    });
  });
})();
