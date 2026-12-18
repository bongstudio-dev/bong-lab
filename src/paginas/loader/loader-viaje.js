/* C · Viaje: la cámara avanza por cuatro mundos y sale a la portada. Cada mundo termina en una pared de color con un hueco en
   forma de Forma; por el hueco ya se ve el que sigue, velado con el color de la pared. Las Formas sueltas flotan antes de cada
   pared, a distintas profundidades, y pasan por los costados. El centro no se mueve nunca.

   Unidades: la cámara recorre 1 por mundo. z es dónde está cada pared; velo, cuánto tapa lo que se ve de lejos por su hueco.
   Formas sueltas: [forma, x, y, tamaño, profundidad, color, giro]
     x, y          dónde se la ve al entrar a su mundo: -1 y 1 son los bordes de la pantalla
     tamaño        el que tiene en ese momento, el lado más largo sobre la medida media de la pantalla
     profundidad   de 0 (pegada a la entrada) a 1 (contra la pared del fondo) */
window.PF_VIAJE = function (h) {
  var PAREDES = [
    { hueco: "sol", color: "azul", tam: .5, z: 1, velo: 0 },
    { hueco: "sol", color: "amarillo", tam: .9, z: 1.2, velo: 0, abre: true },   // el relleno del sol: cerrado al principio
    { hueco: "urea", color: "celeste", tam: .62, z: 2, velo: .25 },
    { hueco: "hoja", color: "terra", tam: .78, z: 3, velo: .35 },
    { hueco: "flor", color: "verde", tam: .86, z: 4, velo: .6 }
  ];
  var MUNDOS = [[],
    [ // Planta
      ["industria", -.82, .7, .6, .34, "azul", 0], ["barras", .86, .56, .5, .42, "azul", 0], ["circulos", .7, -.78, .44, .36, "verde", 0],
      ["urea", -.86, -.62, .46, .5, "azul", -20], ["casco", -.3, .86, .28, .62, "verde", 0], ["industria", .5, .74, .34, .8, "azul", 0],
      ["circulos", -.4, -.8, .28, .74, "azul", 0], ["urea", .82, -.14, .24, .66, "azul", 30] ],
    [ // Suelo
      ["capas", -.9, -.1, .62, .34, "naranja", 0], ["capas", .92, .34, .58, .4, "naranja", 0], ["suelo", -.7, .9, .6, .44, "naranja", 0],
      ["suelo", .72, -.9, .6, .48, "naranja", 180], ["grafico", .8, -.36, .26, .62, "naranja", 20], ["suelo", .62, .9, .46, .7, "naranja", 180],
      ["suelo", -.6, -.86, .46, .74, "naranja", 0], ["capas", -.66, .42, .3, .82, "naranja", 0] ],
    [ // Cultivo
      ["hoja", .8, .66, .74, .32, "verde-claro", 10], ["hoja", -.82, .6, .7, .36, "verde-claro", -80], ["hoja", -.74, -.72, .64, .4, "verde-claro", -150],
      ["hoja", .78, -.7, .66, .44, "verde-claro", 100], ["flor", .5, -.8, .34, .56, "amarillo", 20], ["plantas", -.94, -.04, .5, .52, "verde-claro", 90],
      ["trigo", -.34, .84, .42, .62, "verde-claro", -12], ["flor", -.6, .5, .26, .74, "amarillo", 0], ["trigo", .4, .8, .36, .76, "verde-claro", 14],
      ["plantas", .78, 0, .34, .8, "verde-claro", 90], ["hoja", -.3, -.76, .32, .82, "verde-claro", -120] ],
    [ // Cosecha: ya sobre la foto
      ["trigo", -.74, .5, .72, .5, "amarillo", -16], ["trigo", .78, .54, .7, .56, "naranja", 16], ["trigo", -.82, -.5, .46, .7, "naranja", -34],
      ["trigo", .76, -.56, .48, .76, "amarillo", 34], ["trigo", -.36, .86, .4, .86, "naranja", -8], ["trigo", .4, .88, .38, .94, "amarillo", 8] ]
  ];
  // Tiempos en segundos y velocidad al cruzar cada pared: más alta, más tirón.
  var ENTRA = .45, ENVION = .22, ATRAS = .14, PRIMER = .66, POR_MUNDO = .6, LLEGA = 1.05, CRUCE = 2.7, FINAL = 5.25;
  var FOTO_LEJOS = 13;                        // a qué distancia está la foto: avanza como una capa más, la última
  var t = 0, giro = 0, esperado = 0, ritmo = 1, cam = 0;

  MUNDOS.forEach(function (m, i) { m.forEach(function (p) { p.z = i + p[4]; }); m.sort(function (a, b) { return b.z - a.z; }); });

  function tramo(a, b, va, vb, dur, x) {      // curva de a hasta b que arranca y llega con la velocidad pedida
    var s = Math.min(1, x / dur), s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * a + (s3 - 2 * s2 + s) * dur * va + (3 * s2 - 2 * s3) * b + (s3 - s2) * dur * vb;
  }
  function camara(x) {
    x -= ENTRA; if (x <= 0) return 0;
    if (x < ENVION) return -ATRAS * h.REPOSO(x / ENVION);
    x -= ENVION; if (x < PRIMER) return tramo(-ATRAS, 1, 0, CRUCE, PRIMER, x);
    x -= PRIMER; var i = Math.floor(x / POR_MUNDO);
    if (i < 3) return tramo(i + 1, i + 2, CRUCE, CRUCE, POR_MUNDO, x - i * POR_MUNDO);
    return tramo(4, FINAL, CRUCE, 0, LLEGA, x - 3 * POR_MUNDO);
  }
  var DURA = ENTRA + ENVION + PRIMER + 3 * POR_MUNDO + LLEGA;

  function dibujar() {
    var c = h.ctx, L = h.lienzo.width, A = h.lienzo.height, media = Math.sqrt(L * A) * .8, medio = Math.hypot(L, A) / 2;
    function poner(forma, x, y, escala, grados, hueco) {
      var f = h.FORMAS[forma], r = grados * Math.PI / 180, o = hueco ? h.CENTRO[forma] : [f.w / 2, f.h / 2];
      c.setTransform(escala * Math.cos(r), escala * Math.sin(r), -escala * Math.sin(r), escala * Math.cos(r), L / 2 + x, A / 2 + y);
      c.translate(-o[0], -o[1]);
    }
    function sueltas(m) {
      for (var k = 0; k < m.length; k++) {
        var p = m[k], d = p.z - cam; if (d < .02) continue;
        var e = p[4] / d, lado = p[1] < 0 ? -1 : 1;
        poner(p[0], p[1] * L / 2 * e, p[2] * A / 2 * e, p[3] * media * e / Math.max(h.FORMAS[p[0]].w, h.FORMAS[p[0]].h), p[6] + lado * 14 * Math.max(0, 1 - d));   // se abren un poco al pasar
        c.fillStyle = h.C[p[5]]; c.fill(h.trazo(p[0]));
      }
    }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, L, A);
    sueltas(MUNDOS[4]);
    for (var i = PAREDES.length - 1; i >= 0; i--) {
      var w = PAREDES[i], d = w.z - cam, f = h.FORMAS[w.hueco];
      if (d > .01) {
        var s = w.tam * Math.min(L, A) / f.h / d * (i ? 1 : h.LATIGAZO(t / ENTRA)) * (w.abre ? h.REPOSO((cam - .05) / .75) : 1);
        if (s * h.CENTRO[w.hueco][2] < medio) {
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.globalAlpha = Math.max(0, Math.min(w.velo, (d - .35) * .6));
          c.fillStyle = h.C[w.color]; c.fillRect(0, 0, L, A); c.globalAlpha = 1;
          // La pared: toda la pantalla menos el hueco.
          var pared = new Path2D(); pared.rect(0, 0, L, A);
          if (s > 0) {
            poner(w.hueco, 0, 0, s, i ? (w.abre ? -giro : 0) : giro - 100 * (1 - h.LATIGAZO(t / ENTRA)), true);
            pared.addPath(h.trazo(w.hueco), c.getTransform());
          }
          c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = h.C[w.color]; c.fill(pared, "evenodd");
        }
      }
      if (i > 1) sueltas(MUNDOS[i - 1]);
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
      return { cubierto: t >= DURA, llega: cam > 4.55, fin: t >= DURA };
    }
  };
};
