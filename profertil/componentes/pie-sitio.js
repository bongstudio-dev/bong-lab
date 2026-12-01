/* Pie del sitio: qué variante del componente "Pie de página" (c/pie.js) usa todo el sitio y a qué página va cada link.
   Es la única fuente: la leen el build de las páginas (src/lib/sistema.mjs y Pie.astro) y las páginas estáticas que
   arman el pie en el navegador (por ejemplo la portada de eje). Cambiando acá o en c/pie.js, cambia en todas.
   Los links que no tienen página todavía quedan como texto, con la misma clase. Las rutas son desde /profertil/. */
window.PIE_SITIO = {
  estado: { variante: "institucional", fondo: "azul", etica: true },
  enlaces: {
    "Catálogo": "productos/",
    "Por cultivo": "productos/",
    "Noticias": "novedades/",
    "Sala de prensa": "sala-de-prensa/",
    "Inversores": "inversores/",
    "Biblioteca virtual": "biblioteca/",
    "Fichas y hojas de seguridad": "hojas-de-seguridad/",
    "Proveedores": "proveedores/"
  },
  // Arma el HTML del pie con el componente ya cargado (pieza) y resuelve los links con raiz (la URL de /profertil/).
  // actual: la URL de la página, para marcar su link con aria-current.
  html: function (pieza, raiz, actual) {
    var S = this.estado, E = this.enlaces;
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
