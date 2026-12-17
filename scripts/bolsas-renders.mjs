// Con Astro en marcha, Playwright, Chrome y cwebp instalados:
// node scripts/bolsas-renders.mjs http://localhost:4321/bong-lab/profertil/bolsa-3d/
// Se usa la propia ficha a escala 2×, sin entrada, controles ni fondo.
import { chromium } from "playwright";
import { mkdir, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const base = new URL(process.argv[2] || "http://localhost:4321/bong-lab/profertil/bolsa-3d/");
const dir = "profertil/bolsa-3d";
const archivos = (await readdir(join(dir, "etiquetas"))).filter(n => n.endsWith(".webp"));
await mkdir(join(dir, "renders"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
try {
  const page = await browser.newPage({ viewport: { width: 600, height: 457 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  page.on("pageerror", err => console.error(err));
  await page.route(new URL("render.html", base).href, route => route.fulfill({
    contentType: "text/html", body: `<!doctype html><style>
      body,figure {margin:0} figure {position:relative;width:600px;height:457px}
      img, canvas {position:absolute;inset:0;width:100%;height:100%}
      img, span {visibility:hidden}
    </style><figure><img alt=""></figure>`
  }));
  for (const archivo of archivos) {
    await page.goto(new URL("render.html", base).href);
    await page.evaluate(async nombre => {
      const { montar } = await import("./ficha.js");
      await montar(document.querySelector("figure"), {
        captura: true, glb: "bolsa-horneada.glb", piel: "web/" + nombre, sombra: "sombra.webp",
        relieve: "relieve.webp", estudio: "estudio.hdr",
      });
    }, archivo);
    const png = await page.screenshot({ omitBackground: true });
    execFileSync("cwebp", ["-quiet", "-q", "92", "-m", "6", "-sharp_yuv", "-o", join(dir, "renders", archivo), "--", "-"], { input: png });
    console.log(archivo);
  }
} finally {
  await browser.close();
}
