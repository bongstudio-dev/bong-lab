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
document.body.insertAdjacentHTML("afterbegin", ${js(t.velo)});
document.addEventListener("DOMContentLoaded", function () {
${t.js}
});
`, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
}
