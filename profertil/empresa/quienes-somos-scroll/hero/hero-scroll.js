// Hero sticky con parallax de 3 capas en canvas atado al progreso del scroll.
// Plan B (capas WebP generadas con Nano Banana + chroma key): cielo, primer plano y planta.
(function () {
  var hero = document.querySelector(".pq-hero--scroll");
  if (!hero) return;

  var sticky = hero.querySelector(".pq-hero__sticky");
  var canvas = hero.querySelector(".pq-hero__canvas");
  if (!sticky || !canvas) return;

  var ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileMQ = window.matchMedia("(max-width: 767px)");

  var layers = null; // { sky, plant, fg }
  var currentVariant = null;
  var loadToken = 0;

  var cw = 0;
  var ch = 0;
  var heroTop = 0;
  var scrollSpan = 1;
  var lastP = -1;
  var needsDraw = true;
  var rafId = 0;

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.decoding = "async";
      img.onload = function () {
        if (img.decode) {
          img.decode().then(function () { resolve(img); }, function () { resolve(img); });
        } else {
          resolve(img);
        }
      };
      img.onerror = reject;
      img.src = src;
    });
  }

  function loadLayers(isMobile) {
    var variant = isMobile ? "mobile" : "desktop";
    if (variant === currentVariant) return;
    currentVariant = variant;
    var token = ++loadToken;
    var base = isMobile ? "hero/layers-m/" : "hero/";

    Promise.all([
      loadImage(base + "sky.webp"),
      loadImage(base + "plant.webp"),
      loadImage(base + "foreground.webp")
    ]).then(function (imgs) {
      if (token !== loadToken) return;
      layers = { sky: imgs[0], plant: imgs[1], fg: imgs[2] };
      hero.classList.add("pq-hero--listo");
      needsDraw = true;
      startLoop();
    }).catch(function (err) {
      console.error("Error precargando capas del hero:", err);
    });
  }

  function measure() {
    var rect = sticky.getBoundingClientRect();
    cw = Math.max(1, rect.width);
    ch = Math.max(1, rect.height);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var bw = Math.round(cw * dpr);
    var bh = Math.round(ch * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    var heroRect = hero.getBoundingClientRect();
    heroTop = heroRect.top + window.scrollY;
    scrollSpan = Math.max(1, hero.offsetHeight - sticky.offsetHeight);
    needsDraw = true;
  }

  function draw(p) {
    if (!layers || cw <= 0 || ch <= 0) return;

    var W = layers.plant.naturalWidth || 1248;
    var H = layers.plant.naturalHeight || 832;
    var baseScale = Math.max(cw / W, ch / H) * 1.05;
    var isPortrait = cw < ch;
    var axMain = isPortrait ? 0.56 : 0.50;
    var axFg = isPortrait ? 0.45 : 0.35;

    ctx.fillStyle = "#003DA5";
    ctx.fillRect(0, 0, cw, ch);

    function drawLayer(img, scaleMult, txFrac, tyFrac, ax, ay) {
      var s = baseScale * scaleMult;
      var nw = W * s;
      var nh = H * s;
      var x = cw * ax - nw * ax + txFrac * nw;
      var y = ch * ay - nh * ay + tyFrac * nh;
      ctx.drawImage(img, x, y, nw, nh);
    }

    // 1. Cielo: se mueve poco
    drawLayer(layers.sky, 1 + 0.02 * p, -0.010 * p, -0.018 * p, axMain, 0.45);
    // 2. Primer plano (camino y suelo): se mueve más rápido, anclado al horizonte
    drawLayer(layers.fg, 1 + 0.16 * p, 0.012 * p, 0.012 * p, axFg, 0.50);
    // 3. Planta: se mueve intermedio y escala de 1 a 1.08
    drawLayer(layers.plant, 1 + 0.08 * p, 0.008 * p, -0.015 * p, axMain, 0.52);
  }

  function tick() {
    rafId = 0;
    if (reducedMQ.matches) return;

    var raw = (window.scrollY - heroTop) / scrollSpan;
    var p = raw < 0 ? 0 : raw > 1 ? 1 : raw;

    if (needsDraw || Math.abs(p - lastP) > 0.0001) {
      draw(p);
      lastP = p;
      needsDraw = false;
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMQ.matches || rafId) return;
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  var resizePending = false;
  function onResize() {
    if (resizePending) return;
    resizePending = true;
    requestAnimationFrame(function () {
      resizePending = false;
      if (reducedMQ.matches) return;
      measure();
      loadLayers(mobileMQ.matches);
    });
  }

  function syncMode() {
    if (reducedMQ.matches) {
      stopLoop();
      hero.classList.remove("pq-hero--listo");
      return;
    }
    measure();
    loadLayers(mobileMQ.matches);
    startLoop();
  }

  window.addEventListener("resize", onResize, { passive: true });
  if (reducedMQ.addEventListener) reducedMQ.addEventListener("change", syncMode);
  if (mobileMQ.addEventListener) mobileMQ.addEventListener("change", function () {
    if (!reducedMQ.matches) loadLayers(mobileMQ.matches);
  });

  syncMode();
})();
