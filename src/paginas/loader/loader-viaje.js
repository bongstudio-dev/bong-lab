/* C · Viaje: la cámara avanza hacia una sola Forma al centro y entra por ella. El color de esa Forma es el del mundo que sigue:
   sol amarillo, mundo amarillo; hoja verde, mundo verde; y la última es la ventana a la portada. A los costados pasan dos
   Formas grandes por mundo, todas distintas. Todo es color pleno, sin transparencias. El centro no se mueve nunca.

   Unidades: la cámara recorre 1 por mundo. La Forma central del mundo i está en i + 1.
   Formas de los costados: [forma, x, y, tamaño, profundidad, giro]
     x, y          dónde se la ve al entrar a su mundo: -1 y 1 son los bordes de la pantalla
     tamaño        el lado más largo en ese momento, sobre la medida media de la pantalla
     profundidad   de 0 (pegada a la entrada) a 1 (a la altura de la Forma central) */
window.PF_VIAJE = function (h) {
  var MUNDOS = [
    { color: "azul", centro: "sol", tam: .5, acento: "celeste",
      costados: [["industria", -.8, .72, .62, .7, 0], ["barras", .84, -.62, .5, .9, 0]] },
    { color: "amarillo", centro: "hoja", tam: .56, acento: "naranja",
      costados: [["capas", .88, .5, .66, .72, 0], ["suelo", -.78, -.7, .6, .95, 0]] },
    { color: "verde", centro: "urea", tam: .56, acento: "verde-claro",
      costados: [["flor", -.86, .6, .62, .72, 12], ["trigo", .82, -.6, .54, .95, 14]] }
  ];
  // Tiempos en segundos y velocidad al cruzar cada Forma: más alta, más tirón.
  var ENTRA = .45, ENVION = .22, ATRAS = .14, PRIMER = .62, POR_MUNDO = .62, LLEGA = .6, CRUCE = 2.5, FINAL = 3.6;
  var ASOMA = .3, CRECE = .5;                 // cuánto antes de entrar a un mundo asoma lo que tiene adentro, y cuánto tarda en crecer
  var FOTO_LEJOS = 10;                        // a qué distancia está la foto: avanza como una capa más, la última
  var t = 0, giro = 0, esperado = 0, ritmo = 1, cam = 0, n = MUNDOS.length;

  function tramo(a, b, va, vb, dur, x) {      // curva de a hasta b que arranca y llega con la velocidad pedida
    var s = Math.min(1, x / dur), s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * a + (s3 - 2 * s2 + s) * dur * va + (3 * s2 - 2 * s3) * b + (s3 - s2) * dur * vb;
  }
  function camara(x) {
    x -= ENTRA; if (x <= 0) return 0;
    if (x < ENVION) return -ATRAS * h.REPOSO(x / ENVION);
    x -= ENVION; if (x < PRIMER) return tramo(-ATRAS, 1, 0, CRUCE, PRIMER, x);
    x -= PRIMER; var i = Math.floor(x / POR_MUNDO);
    if (i < n - 1) return tramo(i + 1, i + 2, CRUCE, CRUCE, POR_MUNDO, x - i * POR_MUNDO);
    return tramo(n, FINAL, CRUCE, 0, LLEGA, x - (n - 1) * POR_MUNDO);
  }
  var DURA = ENTRA + ENVION + PRIMER + (n - 1) * POR_MUNDO + LLEGA;

  function dibujar() {
    var c = h.ctx, L = h.lienzo.width, A = h.lienzo.height, media = Math.sqrt(L * A) * .8, medio = Math.hypot(L, A) / 2;
    function poner(forma, x, y, escala, grados, o) {
      var r = grados * Math.PI / 180;
      c.setTransform(escala * Math.cos(r), escala * Math.sin(r), -escala * Math.sin(r), escala * Math.cos(r), L / 2 + x, A / 2 + y);
      c.translate(-o[0], -o[1]);
    }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, L, A);
    for (var i = n - 1; i >= 0; i--) {
      var m = MUNDOS[i], d = i + 1 - cam, f = h.FORMAS[m.centro], k, p, crece;
      if (d > .01) {
        crece = i ? h.LATIGAZO((cam - i + ASOMA) / CRECE) : h.LATIGAZO(t / ENTRA);
        var s = m.tam * Math.min(L, A) / f.h / d * crece;
        if (s * h.CENTRO[m.centro][2] < medio) {                  // el mundo: toda la pantalla menos la Forma central
          var pared = new Path2D(); pared.rect(0, 0, L, A);
          if (s > 0) {
            poner(m.centro, 0, 0, s, i ? 0 : giro - 100 * (1 - crece), h.CENTRO[m.centro]);
            pared.addPath(h.trazo(m.centro), c.getTransform());
          }
          c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = h.C[m.color]; c.fill(pared, "evenodd");
        }
      }
      for (k = m.costados.length - 1; k >= 0; k--) {
        p = m.costados[k]; d = i + p[4] - cam; if (d < .02) continue;
        crece = i ? h.LATIGAZO((cam - i + ASOMA - k * .06) / CRECE) : h.LATIGAZO((t - .12 - k * .08) / ENTRA);
        if (crece <= 0) continue;
        var e = p[4] / d, g = h.FORMAS[p[0]];
        poner(p[0], p[1] * L / 2 * e, p[2] * A / 2 * e, p[3] * media * e * crece / Math.max(g.w, g.h), p[5], [g.w / 2, g.h / 2]);
        c.fillStyle = h.C[m.acento]; c.fill(h.trazo(p[0]));
      }
    }
  }
  return {
    dibujar: dibujar,
    adelantar: function () { ritmo = 4; esperado = h.ESPERA; },
    foto: function () { return Math.max(.8, (FOTO_LEJOS - FINAL) / (FOTO_LEJOS - cam)); },
    paso: function (dt, lista) {
      giro += 26 * dt; t += dt * ritmo;
      if (!lista && t > ENTRA && esperado < h.ESPERA) { esperado += t - ENTRA; t = ENTRA; }
      cam = camara(t);
      return { cubierto: t >= DURA, llega: cam > n + .2, fin: t >= DURA };
    }
  };
};
