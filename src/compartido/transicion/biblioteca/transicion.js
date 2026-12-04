/* Transición entre Novedades, la Biblioteca y sus páginas. En la Biblioteca va fija, sin panel para elegirla:
   usa la que dejó la cabeza (la misma que Novedades, así entrar y salir coinciden). */
(function () {
  var d = document.documentElement, T = window.PF_TR, c = T.c;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var velo = document.getElementById("pf-tr-velo");
  function esPersiana() { return c.v === "persiana" || c.v === "animada"; }
  // Cuánto se queda tapando antes de cambiar: con el logo animado, hasta que termina de armarse.
  function sostiene() { return c.v === "animada" ? c.dur * .2 + c.la : c.dur * 1.45; }
  var ocupado = false;
  function espera(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* Llegada: la persiana sigue de largo; el fundido sin View Transitions termina de subir. */
  function llegar() {
    if (d.classList.contains("pf-tr-tapa")) {
      var abrir = function () { requestAnimationFrame(function () { requestAnimationFrame(function () {
        velo.className = "pf-tr-velo pf-sale"; d.classList.remove("pf-tr-tapa");
        setTimeout(function () { velo.className = "pf-tr-velo"; }, c.dur + 40);
      }); }); };
      // Las portadas de eje avisan cuándo su foto está lista: la persiana la espera tapando.
      if (window.PF_LISTA) window.PF_LISTA.then(abrir); else abrir();
    }
    if (d.classList.contains("pf-tr-llega")) setTimeout(function () { d.classList.remove("pf-tr-llega"); }, c.dur + 40);
  }
  llegar();

  /* Salida: se tapa (o se funde) y recién ahí se cambia de página. */
  async function tapar() {
    if (esPersiana()) { velo.className = "pf-tr-velo pf-entra"; await espera(sostiene()); }
    else { d.classList.add("pf-tr-fuera"); await espera(c.dur * .7); }
  }
  // Solo hacia páginas que también tienen la transición (la lista la arma el build) y no hacia archivos.
  function esDelSitio(u) {
    return u.origin === location.origin && /\/profertil\/(?:__PAGINAS__)\//.test(u.pathname) && !/\.[a-z0-9]{2,5}$/i.test(u.pathname.replace(/index\.html$/, ""));
  }
  function ir(url) {
    ocupado = true;
    T.precarga(url);
    tapar().then(function () {
      try { sessionStorage.setItem("pf-tr-llega", c.v); } catch (err) {}
      location.href = url;
    });
  }
  // Para los scripts que cambian de página sin un link (el buscador con Enter).
  T.ir = function (url) {
    if (ocupado) return;
    if (c.v === "ninguna" || quieto || (c.v === "fundido" && T.vt) || !esDelSitio(new URL(url, location.href)) || T.interna(location.href, url)) location.href = url;
    else ir(url);
  };
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var u = new URL(a.href, location.href);
    if (!esDelSitio(u)) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    if (c.v === "ninguna" || quieto || ocupado) return;
    if (c.v === "fundido" && T.vt) return;
    if (T.interna(location.href, u.href)) return;   // adentro de la sección, el fundido corto (secciones.js)
    e.preventDefault(); ir(u.href);
  });
  // Al volver con el botón del navegador la página puede venir congelada tal cual quedó.
  addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    ocupado = false; velo.className = "pf-tr-velo"; d.classList.remove("pf-tr-fuera", "pf-tr-llega", "pf-tr-tapa");
  });

})();
