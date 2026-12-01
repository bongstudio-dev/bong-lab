// Checkpoints de las piezas en desarrollo: corre en el build de GitHub Pages, antes de Astro.
// Por cada pieza de PIEZAS, toma de la historia de git cada versión de su index.html y la deja publicada al lado
// como v-<commit>.html (mismas rutas relativas: carga las fotos y componentes de su carpeta). Arma además
// versiones.html con la lista, de la más nueva a la más vieja, con la fecha y el mensaje de cada cambio.
// Los archivos se generan solo en el build: no se guardan en el repo. Necesita la historia completa
// (actions/checkout con fetch-depth: 0).
// Probar en local: node scripts/checkpoints.mjs (después borrar los v-*.html y versiones.html que deja).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PIEZAS = [
  { carpeta: "profertil/portada-eje", nombre: "Portada de eje", prefijo: /^Portada (de )?eje( \(celular\))?:\s*/i },
];

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FIRMA = `<!-- firma:bong
      BONG STUDIO
      Versiones de una pieza en desarrollo: cada cambio publicado queda con su propio link para compararlo.

      CRÉDITOS
      María Lopez / Brand Designer
      Marcos Cousseau / Creative Director

      CONTACTO
      https://bongstudio.ar
-->`;

for (const p of PIEZAS) {
  const archivo = path.posix.join(p.carpeta, "index.html");
  const log = git("log", "--format=%h%x09%H%x09%cI%x09%s", "--", archivo).trim().split("\n").filter(Boolean);
  const filas = [];
  log.forEach((linea, i) => {
    const [corto, largo, fecha, asunto] = linea.split("\t");
    let html;
    try { html = git("show", `${largo}:${archivo}`); } catch { return; }
    // La versión vieja no debe indexarse ni confundirse con la actual.
    html = html.replace(/<head>/i, '<head>\n<meta name="robots" content="noindex">');
    fs.writeFileSync(path.join(p.carpeta, `v-${corto}.html`), html);
    const d = new Date(fecha);
    const cuando = d.toLocaleString("es-AR", { timeZone: "America/Argentina/Buenos_Aires", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const texto = asunto.replace(p.prefijo, "");
    filas.push(`<li${i === 0 ? ' class="actual"' : ""}><a href="v-${corto}.html"><span class="n">${log.length - i}</span><time datetime="${fecha}">${cuando}</time><code>${corto}</code></a><p>${esc(texto.charAt(0).toUpperCase() + texto.slice(1))}</p></li>`);
  });

  const pagina = `<!DOCTYPE html>
${FIRMA}
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Versiones · ${esc(p.nombre)}</title>
<style>
  :root { --bg: #f3f0e9; --ink: #12211a; --suave: #5d6b63; --linea: #d9d4c8; --marca: #0f7a53; }
  @media (prefers-color-scheme: dark) { :root { --bg: #12211a; --ink: #f3f0e9; --suave: #a9b5ad; --linea: #2c3d34; --marca: #3ff5ab; } }
  body { margin: 0; background: var(--bg); color: var(--ink); font: 400 16px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 48px 16px 96px; }
  h1 { font-size: 32px; line-height: 1.1; margin: 0 0 8px; letter-spacing: -.01em; }
  .bajada { color: var(--suave); margin: 0 0 32px; }
  .bajada a { color: var(--marca); }
  ol { list-style: none; margin: 0; padding: 0; }
  li { display: grid; grid-template-columns: 210px 1fr; gap: 4px 20px; padding: 14px 0; border-top: 1px solid var(--linea); }
  li a { display: flex; gap: 12px; align-items: baseline; color: var(--marca); text-decoration: none; font-variant-numeric: tabular-nums; }
  li a:hover time { text-decoration: underline; }
  .n { min-width: 2ch; color: var(--suave); font-size: 13px; }
  code { font: 13px ui-monospace, Menlo, monospace; color: var(--suave); }
  li p { margin: 0; }
  li.actual p::after { content: "Actual"; margin-left: 8px; padding: 1px 8px; border-radius: 99px; background: var(--marca); color: var(--bg); font-size: 12px; vertical-align: 2px; }
  @media (max-width: 600px) { li { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<main>
  <h1>${esc(p.nombre)}</h1>
  <p class="bajada">${filas.length} versiones publicadas, de la más nueva a la más vieja. Cada una abre tal como estaba en ese momento. La página en curso está en <a href="./">${esc(p.carpeta)}/</a>.</p>
  <ol>
${filas.map((f) => "    " + f).join("\n")}
  </ol>
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(p.carpeta, "versiones.html"), pagina);
  console.log(`${p.nombre}: ${filas.length} versiones`);
}
