// La animación del pie del sitio (la variante elegida en profertil/componentes/pie-sitio.js), en un solo archivo que
// comparten todas las páginas: el navegador lo baja una vez.
import { PIE } from "../../../lib/sistema.mjs";

export function GET() {
  return new Response("/* Pie del sitio. Sale del componente Pie de página de la librería (c/pie.js). */\n" + PIE.js + "\n", { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
}
