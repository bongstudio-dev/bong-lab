/* Portada de eje · fotos con profundidad
   Cada foto se reemplaza por un lienzo WebGL que la dibuja corrida según su mapa de profundidad (calculado antes de
   publicar, media/<foto>.depth.png: claro = cerca). El corrimiento lo da el lugar de la foto en la pantalla: mientras
   cruza, lo cercano se desplaza más que lo lejano. En la computadora suma un poco el mouse.
   El lienzo hereda la clase y los atributos de la foto, así que conserva todas sus animaciones de scroll.
   Sin WebGL2 las fotos quedan como están.
   Parámetros: ?fuerza=0.05 (intensidad, por defecto 0.045) · ?mapa (muestra el mapa en grises) · ?sinmouse */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search);
  var FUERZA = parseFloat(q.get("fuerza")) || 0.045;
  var VER_MAPA = q.has("mapa"), MOUSE = !q.has("sinmouse") && matchMedia("(pointer: fine)").matches;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var prueba = document.createElement("canvas").getContext("webgl2");
  if (!prueba) return;
  var ext = prueba.getExtension("WEBGL_lose_context"); if (ext) ext.loseContext();

  var chica = matchMedia("(max-width: 760px)").matches, dpr = Math.min(devicePixelRatio || 1, 2);
  function elegir(img) {
    var pic = img.parentElement && img.parentElement.tagName === "PICTURE" ? img.parentElement : null;
    if (pic && chica) { var s = pic.querySelector("source"); if (s) return s.getAttribute("srcset"); }
    var set = img.getAttribute("srcset");
    if (set) {   // la menor que alcance para el ancho de pantalla
      var ops = set.split(",").map(function (p) { var a = p.trim().split(/\s+/); return { u: a[0], w: parseInt(a[1], 10) || 0 }; })
        .sort(function (a, b) { return a.w - b.w; });
      var nec = innerWidth * dpr;
      for (var i = 0; i < ops.length; i++) if (ops[i].w >= nec) return ops[i].u;
      return ops[ops.length - 1].u;
    }
    return img.getAttribute("src");
  }

  var VS = "#version 300 es\nin vec2 a;out vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
  var FS = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 c;uniform sampler2D foto,prof;uniform vec2 off;uniform float zoom,mapa;" +
    "float d(vec2 p){return texture(prof,p).r;}" +
    "void main(){vec2 s=(uv-.5)/zoom+.5;vec2 t=s;" +
    "for(int i=0;i<4;i++){t=s+off*(d(t)-.5);}" +   // se busca el punto de la foto que cae acá (aproximación en 4 pasos)
    "vec3 col=mix(texture(foto,t).rgb,vec3(d(t)),mapa);c=vec4(col,1.);}";

  function sombreador(gl) {
    function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    gl.useProgram(p);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return p;
  }
  function textura(gl, unidad, fuente) {
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unidad); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fuente);
  }
  function cargar(src) { return new Promise(function (ok, mal) { var i = new Image(); i.decoding = "async"; i.onload = function () { ok(i); }; i.onerror = mal; i.src = src; }); }

  var fotos = [];
  var imgs = [].slice.call(document.querySelectorAll(".pe-foto img, .pe-datos__foto, .pe-fila__foto img"));
  imgs.forEach(function (img, n) {
    var src = elegir(img), mapa = src.replace(/\.(webp|jpe?g|png)$/i, ".depth.png");
    var cv = document.createElement("canvas");
    for (var i = 0; i < img.attributes.length; i++) {
      var a = img.attributes[i].name;
      if (!/^(src|srcset|sizes|alt|loading|fetchpriority|decoding)$/.test(a)) cv.setAttribute(a, img.attributes[i].value);
    }
    cv.setAttribute("role", "presentation");
    cv.style.objectFit = "cover";
    var gl = cv.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    if (!gl || !sombreador(gl)) return;
    var pic = img.parentElement.tagName === "PICTURE" ? img.parentElement : img;
    var f = { cv: cv, gl: gl, caja: null, ver: false, ox: 1e9, oy: 1e9, listo: false };
    // Se cambia ya (antes del script de la página, que toma estos elementos); se dibuja cuando llega la foto.
    pic.parentNode.replaceChild(cv, pic);
    f.caja = cv.parentElement;
    fotos.push(f);
    // La foto del hero primero; el resto, con un respiro.
    var espera = n === 0 ? Promise.resolve() : new Promise(function (ok) { setTimeout(ok, 400); });
    espera.then(function () { return Promise.all([cargar(src), cargar(mapa)]); }).then(function (r) {
      var foto = r[0], prof = r[1], lado = Math.max(foto.naturalWidth, foto.naturalHeight), tope = chica ? 1600 : 2560;
      var k = Math.min(1, tope / lado);
      cv.width = Math.round(foto.naturalWidth * k); cv.height = Math.round(foto.naturalHeight * k);
      gl.viewport(0, 0, cv.width, cv.height);
      var p = gl.getParameter(gl.CURRENT_PROGRAM);
      textura(gl, 0, foto); textura(gl, 1, prof);
      gl.uniform1i(gl.getUniformLocation(p, "foto"), 0); gl.uniform1i(gl.getUniformLocation(p, "prof"), 1);
      gl.uniform1f(gl.getUniformLocation(p, "zoom"), 1 + FUERZA * 1.1);
      gl.uniform1f(gl.getUniformLocation(p, "mapa"), VER_MAPA ? 1 : 0);
      f.uOff = gl.getUniformLocation(p, "off");
      f.listo = true; f.ox = 1e9;
    }).catch(function () {
      // Sin mapa: vuelve la foto tal cual.
      if (cv.parentNode) cv.parentNode.replaceChild(pic, cv);
      f.listo = false; f.muerta = true;
    });
  });
  if (!fotos.length) return;

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { fotos.forEach(function (f) { if (f.caja === e.target) f.ver = e.isIntersecting; }); });
  }, { rootMargin: "20% 0px" });
  fotos.forEach(function (f) { io.observe(f.caja); });

  // Alto de pantalla estable (sonda de 100svh; se vuelve a medir solo si cambia el ancho).
  var sonda = document.createElement("div");
  sonda.style.cssText = "position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
  document.body.appendChild(sonda);
  var H = sonda.offsetHeight || innerHeight, W = innerWidth;
  addEventListener("resize", function () { if (innerWidth !== W) { W = innerWidth; H = sonda.offsetHeight || innerHeight; } });

  var mx = 0, my = 0, sx = 0, sy = 0;
  if (MOUSE) addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  function cuadro() {
    sx += (mx - sx) * 0.06; sy += (my - sy) * 0.06;
    for (var i = 0; i < fotos.length; i++) {
      var f = fotos[i]; if (!f.listo || !f.ver) continue;
      var r = f.caja.getBoundingClientRect();
      // -1 cuando la caja asoma abajo, 0 al centro, 1 cuando se va arriba
      var p = ((H / 2) - (r.top + r.height / 2)) / ((H + r.height) / 2);
      p = Math.max(-1.2, Math.min(1.2, p));
      var ox = -sx * FUERZA * 0.5, oy = p * FUERZA - sy * FUERZA * 0.35;
      if (Math.abs(ox - f.ox) < 1e-5 && Math.abs(oy - f.oy) < 1e-5) continue;
      f.ox = ox; f.oy = oy;
      f.gl.uniform2f(f.uOff, ox, oy);
      f.gl.drawArrays(f.gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
})();
