/* Loader de la portada. Un lienzo tapa la página y dibuja las Formas del sistema; la última se abre como una ventana por la que
   se ve la portada real. Cuando cubre la pantalla, el lienzo se saca y queda la portada, sin fundido. El lienzo no necesita
   cargar nada, así que arranca con el primer cuadro. Si la foto todavía no llegó, la Forma espera girando.

   Tres variantes: A · Sol y B · Formas son los guiones de acá abajo; C · Viaje está en loader-viaje.js.
   Cada escena de A y B: entra, queda, toma envión (se achica) y sale hasta cubrir. Tiempos en segundos.
     forma   Forma del sistema
     fondo   color de atrás; color: el de la Forma (sin color es la ventana a la portada); explota: color con el que sale
     alto    tamaño en reposo, sobre el lado menor de la pantalla
     giro    grados por segundo; desde: grados de los que viene al entrar */
(function () {
  var d = document.documentElement, lienzo = document.getElementById("ld-lienzo"), foto = document.querySelector(".ld-foto img");
  if (!d.classList.contains("ld-va")) { lienzo.remove(); return; }

  var FORMAS = /*__FORMAS__*/{};
  // Centro de cada ventana y radio macizo alrededor, en unidades del dibujo: con eso se sabe cuándo cubre la pantalla.
  var CENTRO = { sol: [130.956, 132.029, 70], flor: [134.3, 139.08, 24], estrella: [142.164, 142.164, 44], urea: [108, 164, 104], hoja: [84, 140, 66] };
  var C = { azul: "#003DA5", celeste: "#4086FF", amarillo: "#EABA2C", naranja: "#E57F19", verde: "#2D8035", "verde-claro": "#5EB53A", terra: "#8A4818" };
  var GUIONES = {
    a: [{ forma: "sol", fondo: "azul", alto: .62, giro: 26, desde: -120, entra: .62, queda: .22, envion: .3, sale: .86 }],
    b: [{ forma: "sol", fondo: "azul", color: "amarillo", alto: .46, giro: 40, desde: -90, entra: .36, queda: 0, envion: .15, sale: .2 },
        { forma: "flor", fondo: "amarillo", color: "naranja", explota: "verde", alto: .52, giro: -70, desde: 120, entra: .34, queda: 0, envion: .15, sale: .22 },
        { forma: "estrella", fondo: "verde", alto: .8, giro: 0, desde: 90, entra: .37, queda: 0, envion: .16, sale: .55 }]
  };
  var ESPERA = 4, FOTO_DE = .8, FOTO_ASIENTA = .75;   // tope de espera por la foto; en A y B avanza de .8 a 1 y se asienta después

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
  var ctx = lienzo.getContext("2d"), trazos = {};
  function trazo(f) { return trazos[f] || (trazos[f] = new Path2D(FORMAS[f].d)); }

  /* A y B */
  function escenas(guion) {
    var ultima = guion[guion.length - 1], i = 0, t = 0, giro = 0, esperado = 0, despues = 0, cubierto = false, tz = 0;
    function escala(e, t) {
      var an = lienzo.width, al = lienzo.height, c = CENTRO[e.forma];
      var rep = Math.min(an, al) * e.alto / FORMAS[e.forma].h, cubre = Math.hypot(an, al) / 2 / c[2] * 1.04, chica = rep * .78;
      if (t < e.entra) return rep * LATIGAZO(t / e.entra);
      t -= e.entra; if (t < e.queda) return rep;
      t -= e.queda; if (t < e.envion) return rep + (chica - rep) * REPOSO(t / e.envion);
      t -= e.envion;
      return chica * Math.pow(cubre / chica, ACELERA(Math.min(1, t / e.sale)));   // proporcional: se siente como avanzar, no como inflar
    }
    return {
      dibujar: function () {
        var e = guion[i], s = escala(e, t), c = CENTRO[e.forma], sale = t >= e.entra + e.queda + e.envion;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = C[e.fondo]; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
        if (e.color) ctx.fillStyle = C[sale && e.explota || e.color]; else ctx.globalCompositeOperation = "destination-out";
        ctx.translate(lienzo.width / 2, lienzo.height / 2);
        ctx.rotate((giro + e.desde * (1 - LATIGAZO(t / (e.entra * 1.15)))) * Math.PI / 180);
        ctx.scale(s, s); ctx.translate(-c[0], -c[1]);
        ctx.fill(trazo(e.forma));
      },
      adelantar: function () {
        if (i < guion.length - 1) { i = guion.length - 1; giro = 0; t = 0; }
        t = Math.max(t, ultima.entra + ultima.queda); esperado = ESPERA;
      },
      foto: function () { return FOTO_DE + (1 - FOTO_DE) * ASIENTA(Math.max(0, tz) / (ultima.sale + FOTO_ASIENTA)); },
      paso: function (dt, lista) {
        var e = guion[i], tope = e.entra + e.queda, fin = tope + e.envion + e.sale;
        if (cubierto) despues += dt;
        else {
          giro += e.giro * dt; t += dt;
          if (e === ultima && !lista && t > tope && esperado < ESPERA) { esperado += t - tope; t = tope; }
          if (t >= fin) { if (e === ultima) cubierto = true; else { t -= fin; giro = 0; i++; } }
        }
        if (guion[i] === ultima) tz = cubierto ? ultima.sale + despues : t - (ultima.entra + ultima.queda + ultima.envion);
        return { cubierto: cubierto, llega: tz > ultima.sale * .8, fin: tz >= ultima.sale + FOTO_ASIENTA };
      }
    };
  }

  /* Lo común: reloj, foto, primera visita y adelantar */
  var v = window.PF_LOADER.v, motor, antes = 0, lista = false, cubierto = false, vivo = true, AVISOS = ["pointerdown", "keydown", "wheel"];
  function medir() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = Math.round(lienzo.clientWidth * dpr); lienzo.height = Math.round(lienzo.clientHeight * dpr);
  }
  function remedir() { if (!cubierto) { medir(); motor.dibujar(); } }
  function ubicarFoto() { var s = motor.foto(); foto.style.transform = s >= 1 ? "" : "scale(" + s + ")"; }
  function descubrir() {
    if (cubierto) return; cubierto = true; lienzo.remove(); d.classList.remove("ld-va");
    try { localStorage.setItem(window.PF_LOADER.clave, "1"); } catch (e) {}
  }
  function terminar() {
    vivo = false; descubrir(); d.classList.add("ld-llega"); foto.style.transform = "";
    AVISOS.forEach(function (a) { removeEventListener(a, adelantar); }); removeEventListener("resize", remedir);
  }
  function adelantar() { if (!cubierto) motor.adelantar(); }   // un toque, una tecla o la rueda
  function cuadro(ahora) {
    if (!vivo) return;
    try {
      var dt = antes ? Math.min(.05, (ahora - antes) / 1000) : 0; antes = ahora;   // un cuadro trabado no se come el gesto
      var r = motor.paso(dt, lista);
      if (r.llega) d.classList.add("ld-llega");                  // el título entra cuando la ventana ya pasó por él
      if (r.cubierto) descubrir(); else motor.dibujar();
      ubicarFoto();
      if (r.fin) return terminar();
    } catch (e) { return terminar(); }
    requestAnimationFrame(cuadro);
  }
  try {
    motor = v === "c" ? window.PF_VIAJE({ ctx: ctx, lienzo: lienzo, FORMAS: FORMAS, CENTRO: CENTRO, C: C, ESPERA: ESPERA, trazo: trazo, LATIGAZO: LATIGAZO, REPOSO: REPOSO }) : escenas(GUIONES[v]);
    medir(); addEventListener("resize", remedir);
    AVISOS.forEach(function (a) { addEventListener(a, adelantar, { passive: true }); });
    foto.decode().then(function () { lista = true; }, function () { lista = true; });
    ubicarFoto(); motor.dibujar(); lienzo.style.background = "none";
    requestAnimationFrame(cuadro);
  } catch (err) { terminar(); }
})();
