// La transición entre páginas para las páginas que no arma Pagina.astro (la portada de eje): un solo script, justo después
// de <body>. Pone el estilo y el paño antes de pintar; la salida y la llegada arrancan con la página ya leída.
import { transicion, js } from "../../../lib/sistema.mjs";

export function GET() {
  const t = transicion("biblioteca");
  return new Response(`/* Transición entre páginas del sitio. Sale del componente Transiciones de página de la librería. */
(function () {
  var e = document.createElement("style"); e.textContent = ${js(t.css)}; document.head.appendChild(e);
})();
${t.cabeza}
// Entrada del catálogo a prueba: ?entrada en una portada la deja prendida para toda la pestaña.
(function () {
  var q = new URLSearchParams(location.search).get("entrada");
  if (q !== null) try { sessionStorage.setItem("pf-entrada", q === "0" ? "0" : "1"); } catch (e) {}
})();
document.body.insertAdjacentHTML("afterbegin", ${js(t.velo)});
document.addEventListener("DOMContentLoaded", function () {
${t.js}
});
`, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
}
