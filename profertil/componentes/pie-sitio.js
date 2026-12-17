/* Pie del sitio: qué variante del componente "Pie de página" (c/pie.js) usa todo el sitio y a qué página va cada link.
   Es la única fuente: la leen el build de las páginas (src/lib/sistema.mjs y Pie.astro) y las páginas estáticas que
   arman el pie en el navegador (por ejemplo la portada de eje). Cambiando acá o en c/pie.js, cambia en todas.
   Los links que no tienen página todavía quedan como texto, con la misma clase. Las rutas son desde /profertil/. */
window.PIE_SITIO = {
  estado: { variante: "revela", fondo: "azul", etica: true },
  enlaces: {
    "Catálogo": "productos/",
    "Por cultivo": "productos/",
    "Noticias": "novedades/",
    "Sala de prensa": "sala-de-prensa/",
    "Finanzas": "finanzas/",
    "Biblioteca virtual": "biblioteca/",
    "Fichas y hojas de seguridad": "hojas-de-seguridad/",
    "Proveedores": "proveedores/",
    "Escribinos": "contacto/contacto-directo/",
    "Solicitar interferencias": "contacto/solicitar-interferencias/",
    "Privacidad": "terminos-y-condiciones/",
    "Términos de uso": "terminos-y-condiciones/",
    "Mapa del sitio": "mapa-del-sitio/"
  },
  // El estado con los valores de fábrica del componente en todo lo que no se define acá.
  completo: function (pieza) {
    var s = {}, E = this.estado;
    pieza.controles.forEach(function (k) { if (k.id) s[k.id] = k.def; });
    Object.keys(E).forEach(function (k) { s[k] = E[k]; });
    return s;
  },
  // El script del pie (la animación de la variante). Se corre con el pie ya puesto en la página.
  js: function (pieza) { return pieza.js(this.completo(pieza)) + "\n;(" + this.empuje + ")();"; },
  // El pie empuja la barra al llegar arriba. Lo hace el CSS (pieza "barra" de base.css); esto es para los navegadores que
  // no tienen animaciones atadas al scroll.
  empuje: function () {
    if (window.CSS && CSS.supports("(animation-timeline: view()) and (timeline-scope: --a)")) return;
    var pie = document.querySelector(".pf-pie"), barra = document.querySelector(".pf-barra");
    if (!pie || !barra) return;
    function mover() {
      var alto = barra.offsetHeight, y = Math.max(-alto, Math.min(0, pie.getBoundingClientRect().top - alto));
      barra.style.setProperty("--pf-empuje", y + "px");
    }
    addEventListener("scroll", mover, { passive: true }); addEventListener("resize", mover); mover();
  },
  // Arma el HTML del pie con el componente ya cargado (pieza) y resuelve los links con raiz (la URL de /profertil/).
  // actual: la URL de la página, para marcar su link con aria-current.
  html: function (pieza, raiz, actual) {
    var S = this.completo(pieza), E = this.enlaces;
    return pieza.html(S)
      .replace('<footer class="pf-pie"', '<footer class="pf-pie" data-variante="' + S.variante + '" data-fondo="' + S.fondo + '"')
      .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, function (_, attrs, adentro) {
        var r = E[adentro.replace(/<[^>]*>/g, "").trim()];
        if (!r) { var c = /\bclass="([^"]*)"/.exec(attrs); return "<span" + (c ? ' class="' + c[1] + '"' : "") + ">" + adentro + "</span>"; }
        var href = raiz + r;
        return "<a" + attrs.replace(/\bhref="[^"]*"/, 'href="' + href + '"') + (actual === href ? ' aria-current="page"' : "") + ">" + adentro + "</a>";
      });
  }
};
