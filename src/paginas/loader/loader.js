/* Loader de la portada. Un lienzo tapa la página y dibuja las Formas del sistema; la última no se pinta: es un agujero por
   el que se ve la portada real. Al agrandarse hasta cubrir la pantalla, el lienzo se saca y queda la portada, sin fundido.
   El lienzo no necesita cargar nada, así que arranca con el primer cuadro. Si la foto todavía no llegó, la última Forma
   espera girando (se ve amarilla, el fondo de la portada).

   Cada escena: entra, queda, toma envión (se achica) y sale hasta cubrir. Tiempos en segundos.
     forma   Forma del sistema; centro y lleno: su centro y el radio macizo alrededor, en unidades del dibujo
     fondo   color de atrás; color: el de la Forma (sin color es la ventana a la portada); sale: color con el que explota
     alto    tamaño en reposo, sobre el lado menor de la pantalla
     giro    grados por segundo; desde: grados de los que viene al entrar */
(function () {
  var d = document.documentElement, lienzo = document.getElementById("ld-lienzo"), foto = document.querySelector(".ld-foto img");
  if (!d.classList.contains("ld-va")) { lienzo.remove(); return; }

  var FORMAS = /*__FORMAS__*/{};
  var CENTRO = { sol: [130.956, 132.029, 70], flor: [134.3, 139.08, 24], estrella: [142.164, 142.164, 44] };
  var C = { azul: "#003DA5", amarillo: "#EABA2C", naranja: "#E57F19", verde: "#2D8035" };
  var GUIONES = {
    // A · Por el sol: un solo gesto, la foto ya está adentro.
    a: [{ forma: "sol", fondo: "azul", alto: .62, giro: 26, desde: -120, entra: .62, queda: .22, envion: .3, sale: .86 }],
    // B · Por las formas: cada una explota y se vuelve el fondo de la que sigue.
    b: [{ forma: "sol", fondo: "azul", color: "amarillo", alto: .46, giro: 40, desde: -90, entra: .36, queda: 0, envion: .15, sale: .2 },
        { forma: "flor", fondo: "amarillo", color: "naranja", explota: "verde", alto: .52, giro: -70, desde: 120, entra: .34, queda: 0, envion: .15, sale: .22 },
        { forma: "estrella", fondo: "verde", alto: .8, giro: 0, desde: 90, entra: .37, queda: 0, envion: .16, sale: .55 }]
  };
  var ESPERA = 4, FOTO_DE = .8, FOTO_ASIENTA = .75;   // tope de espera por la foto; la foto avanza de .8 a 1 y se asienta después

  function bezier(x1, y1, x2, y2) {
    function f(a, b, t) { return ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; }
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 18; i++) { if (f(x1, x2, t) < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return f(y1, y2, t);
    };
  }
  var LATIGAZO = bezier(.1, 0, .15, 1), REPOSO = bezier(.4, 0, .4, 1), ACELERA = bezier(.5, 0, .8, .6), ASIENTA = bezier(.45, 0, .15, 1);

  var ctx = lienzo.getContext("2d"), guion = GUIONES[window.PF_LOADER.v], ultima = guion[guion.length - 1];
  var an, al, dpr, i = 0, t = 0, giro = 0, antes = 0, esperado = 0, lista = false, despues = 0, cubierto = false, vivo = true;
  guion.forEach(function (e) { e.p = new Path2D(FORMAS[e.forma].d); e.h = FORMAS[e.forma].h; e.c = CENTRO[e.forma]; });

  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    an = lienzo.clientWidth; al = lienzo.clientHeight;
    lienzo.width = Math.round(an * dpr); lienzo.height = Math.round(al * dpr);
  }
  function fotoEn(x) { foto.style.transform = x >= 1 ? "" : "scale(" + (FOTO_DE + (1 - FOTO_DE) * ASIENTA(x)) + ")"; }

  function escala(e, t) {
    var rep = Math.min(an, al) * e.alto / e.h, cubre = Math.hypot(an, al) / 2 / e.c[2] * 1.04, chica = rep * .78;
    if (t < e.entra) return rep * LATIGAZO(t / e.entra);
    t -= e.entra; if (t < e.queda) return rep;
    t -= e.queda; if (t < e.envion) return rep + (chica - rep) * REPOSO(t / e.envion);
    t -= e.envion;
    return chica * Math.pow(cubre / chica, ACELERA(Math.min(1, t / e.sale)));   // proporcional: se siente como avanzar, no como inflar
  }
  function dibujar(e) {
    var s = escala(e, t) * dpr, sale = t >= e.entra + e.queda + e.envion;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = C[e.fondo]; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    if (e.color) ctx.fillStyle = C[sale && e.explota || e.color]; else ctx.globalCompositeOperation = "destination-out";
    var g = (giro + e.desde * (1 - LATIGAZO(Math.min(1, t / (e.entra * 1.15))))) * Math.PI / 180;
    ctx.translate(lienzo.width / 2, lienzo.height / 2); ctx.rotate(g); ctx.scale(s, s); ctx.translate(-e.c[0], -e.c[1]);
    ctx.fill(e.p);
  }
  function descubrir() { if (cubierto) return; cubierto = true; lienzo.remove(); d.classList.remove("ld-va"); try { localStorage.setItem(window.PF_LOADER.clave, "1"); } catch (e) {} }
  function terminar() { vivo = false; descubrir(); d.classList.add("ld-llega"); foto.style.transform = ""; soltar(); }

  function cuadro(ahora) {
    if (!vivo) return;
    var dt = antes ? Math.min(.05, (ahora - antes) / 1000) : 0; antes = ahora;   // un cuadro trabado no se come el gesto
    var e = guion[i];
    if (!cubierto) {
      var tope = e.entra + e.queda;
      giro += e.giro * dt; t += dt;
      if (e === ultima && !lista && t > tope && esperado < ESPERA) { esperado += t - tope; t = tope; }
      var fin = tope + e.envion + e.sale;
      if (t >= fin) {
        if (e === ultima) { descubrir(); }
        else { t -= fin; giro = 0; e = guion[++i]; }
      }
      if (!cubierto) dibujar(e);
    }
    if (e === ultima) {
      var zoom = e.entra + e.queda + e.envion;
      if (cubierto) despues += dt;
      var tz = cubierto ? e.sale + despues : t - zoom;
      if (tz > e.sale * .8) d.classList.add("ld-llega");            // el título entra cuando la ventana ya pasó por él
      fotoEn(Math.max(0, tz) / (e.sale + FOTO_ASIENTA));
      if (tz >= e.sale + FOTO_ASIENTA) return terminar();
    }
    requestAnimationFrame(cuadro);
  }

  // Un toque, una tecla o la rueda adelantan: va derecho a la última Forma y la atraviesa.
  function adelantar() {
    if (cubierto) return;
    if (i < guion.length - 1) { i = guion.length - 1; giro = 0; t = 0; }
    t = Math.max(t, ultima.entra + ultima.queda); esperado = ESPERA;
  }
  var AVISOS = ["pointerdown", "keydown", "wheel"];
  function soltar() { AVISOS.forEach(function (a) { removeEventListener(a, adelantar); }); removeEventListener("resize", medir); }

  try {
    medir(); addEventListener("resize", medir);
    AVISOS.forEach(function (a) { addEventListener(a, adelantar, { passive: true }); });
    foto.decode().then(function () { lista = true; }, function () { lista = true; });
    fotoEn(0); dibujar(guion[0]); lienzo.style.background = "none";
    requestAnimationFrame(cuadro);
  } catch (err) { terminar(); }
})();
