/* Qué transición corresponde entre dos páginas. Va en el head, después de transicion-cabeza.js.
   - De una sección a otra (o desde una portada): la persiana. Ahí la página que llega se arma (compartido/entrada).
   - Adentro de una sección (la lista y sus notas o documentos, también con el botón atrás): un fundido corto que hace el
     navegador. Si el navegador no lo tiene, la página cambia sin más.
   - Productos: el catálogo (con sus vistas por cultivo y por línea) es una sección y cada ficha es otra: entre el catálogo
     y una ficha va la persiana, como entre las páginas de los ejes. */
(function () {
  var T = window.PF_TR, d = document.documentElement;
  var LINEAS = /^(?:__LINEAS__)$/;
  // En los ejes cada página interna es su propia sección: ir de Quiénes somos a Producción lleva persiana.
  var EJES = /^(?:__EJES__)$/;
  var CULTIVOS = /^(?:__CULTIVOS__)$/;
  // Las listas que abren sus documentos en la página de documento de la Biblioteca: ir y volver también es adentro.
  var CON_DOCUMENTOS = /^(?:hojas-de-seguridad|inversores|legajo-impositivo|proveedores|sala-de-prensa|productos)$/;
  function lugar(url) {
    var u; try { u = new URL(url, location.href); } catch (e) { return null; }
    var m = u.origin === location.origin && /\/profertil\/(.+)$/.exec(u.pathname);
    if (!m) return null;
    var p = m[1].replace(/index\.html$/, "").split("/").filter(Boolean);
    if (!p.length || /^(?:portada-eje|portadas)$/.test(p[0])) return null;
    var base = LINEAS.test(p[0]) ? "productos" : p[0];
    var ficha = p[0] === "productos" && p[1] && !CULTIVOS.test(p[1]);
    return { sec: ficha || EJES.test(p[0]) ? p.slice(0, 2).join("/") : base, base: base, doc: p[0] === "biblioteca" && p.length > 1 };
  }
  T.interna = function (a, b) {
    var x = lugar(a), y = lugar(b);
    if (!x || !y) return false;
    return x.sec === y.sec || (x.doc && CON_DOCUMENTOS.test(y.base)) || (y.doc && CON_DOCUMENTOS.test(x.base));
  };
  // Al ir a una portada de eje, su foto empieza a bajar mientras la persiana tapa.
  T.precarga = function (url) {
    var m = /^(.*\/portada-eje\/)(?:([a-z-]+)\/)?(?:index\.html)?$/.exec(new URL(url, location.href).pathname);
    if (m) new Image().src = m[1] + "media/" + (m[2] ? m[2] + "/" : "") + (matchMedia("(max-width: 760px)").matches ? "hero-chica.webp" : "hero.webp");
  };
  if (T.c.v === "fundido" || !lugar(location.href)) return;
  var s = document.createElement("style");
  s.textContent = "@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }" +
    "@keyframes pf-int-sale { to { opacity: 0; } } @keyframes pf-int-entra { from { opacity: 0; } }" +
    ":root.pf-tr-interna::view-transition-old(root) { animation: pf-int-sale 240ms ease both; }" +
    ":root.pf-tr-interna::view-transition-new(root) { animation: pf-int-entra 240ms ease both; }";
  document.head.appendChild(s);
  function saltear(v) { [v.ready, v.finished].forEach(function (x) { if (x) x.catch(function () {}); }); v.skipTransition(); }
  // El navegador avisa al irse y al llegar: si no es adentro de la sección, no hay fundido (la persiana ya se encarga).
  addEventListener("pageswap", function (e) {
    if (!e.viewTransition) return;
    var a = e.activation && e.activation.entry;
    if (!a || !a.url || !T.interna(location.href, a.url)) saltear(e.viewTransition);
  });
  addEventListener("pagereveal", function (e) {
    if (!e.viewTransition) return;
    var n = window.navigation && navigation.activation, de = (n && n.from && n.from.url) || document.referrer;
    if (!T.interna(de, location.href)) { saltear(e.viewTransition); return; }
    d.classList.add("pf-tr-interna");
    function fin() { d.classList.remove("pf-tr-interna"); }
    e.viewTransition.finished.then(fin, fin);
  });
  // Al llegar desde adentro, el primer cuadro espera a que la página esté leída entera: así el fundido no pasa por una a medio armar.
  if (document.referrer && T.interna(document.referrer, location.href)) {
    var l = document.createElement("link");
    l.rel = "expect"; l.href = "#pf-fin"; l.setAttribute("blocking", "render");
    document.head.appendChild(l);
  }
})();
