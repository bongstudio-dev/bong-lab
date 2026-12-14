import { PAGINAS_EJE } from "./paginas-eje/contenido.mjs";
import { CAPAS } from "../paginas/pagina-eje-capas/paginas.mjs";

// Las páginas de eje armadas con el sistema base (plantilla E, /profertil/<eje>/<pagina>/) que este armado tiene y el Lab
// publicado todavía no: se diseñan en local y aún no subieron. Se pregunta al Lab por cada una; las que dan 404 son las
// que faltan publicar.
// En GitHub Actions el armado es la publicación misma: todo lo que arma sale publicado, así que no hay ninguna.
// Si el Lab no responde, devuelve null y el inicio sale sin el estado: el armado no se frena.
const LAB = "https://bongstudio-dev.github.io/bong-lab/profertil/";
let memo;

export function leerSinPublicar() {
  if (process.env.GITHUB_ACTIONS) return Promise.resolve([]);
  return (memo ??= buscar());
}

async function buscar() {
  const paginas = PAGINAS_EJE.filter((p) => CAPAS[p.id]).map((p) => ({ n: p.nombre, ruta: p.eje + "/" + p.id + "/" }));
  try {
    const estados = await Promise.all(paginas.map(async (p) => {
      const r = await fetch(LAB + p.ruta, { method: "HEAD", signal: AbortSignal.timeout(10000) });
      if (r.status !== 404 && !r.ok) throw new Error(p.ruta + " respondió " + r.status);
      return r.status === 404;
    }));
    return paginas.filter((_, i) => estados[i]);
  } catch (e) {
    memo = undefined;   // que el próximo pedido vuelva a probar
    console.warn("[sin publicar] El Lab publicado no respondió (" + e.message + "): el inicio sale sin ese estado.");
    return null;
  }
}
