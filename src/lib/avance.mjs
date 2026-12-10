import PROYECTO from "./avance-proyecto.json" with { type: "json" };
import { loadEnv } from "vite";

// El avance del sitio según el mapa de arquitectura: las páginas y plantillas por etapa, con su nombre y sus direcciones, la misma cuenta que la tarjeta
// "Avance A + B" de la herramienta. Se lee al armar el sitio, así que los números son los de la última publicación.
// Si el mapa no responde, devuelve null y la página sale sin la barra: el build no se frena.
const MAPA = "https://entregables.bongstudio.ar/api/arquitectura?mapa=profertil-v1";
const ETAPA = { diseno: "diseno", ajuste: "ajuste", listo: "listo", maqueta: "listo", desarrollo: "listo", publicada: "listo" };

export async function leerAvance() {
  try {
    const r = await fetch(MAPA, { headers: { "User-Agent": "Mozilla/5.0 (bong-lab)" }, signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error("respondió " + r.status);
    const { doc } = await r.json(), c = { total: 0, listo: [], ajuste: [], diseno: [], sin: [] };
    (function rec(ns) {
      for (const n of ns || []) {
        if (n.tipo === "fuera") continue;   // lo que está fuera del mapa no cuenta, tampoco sus hijos
        if (n.tipo === "pagina" || n.tipo === "plantilla") { c.total++; c[ETAPA[n.avance] || "sin"].push({ n: n.nombre, urls: n.urls || [] }); }
        rec(n.hijos);
      }
    })(doc.roots);
    return c.total ? c : null;
  } catch (e) {
    console.warn("[avance] El mapa de arquitectura no respondió (" + e.message + "): el inicio sale sin la barra.");
    return null;
  }
}

// El avance del proyecto general, en hitos. Si el build tiene la dirección del panel en AVANCE_PROYECTO lo lee de ahí;
// si no, o si no responde, usa los últimos números guardados en avance-proyecto.json.
export async function leerProyecto() {
  const url = process.env.AVANCE_PROYECTO || loadEnv("", process.cwd(), "").AVANCE_PROYECTO;   // en local, desde .env (fuera del repo)
  if (!url) return PROYECTO;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
    const m = r.ok && (await r.text()).match(/(\d+) de (\d+) hitos/);
    if (m && +m[2]) return { hechos: +m[1], total: +m[2] };
  } catch {}
  console.warn("[avance] El panel del proyecto no respondió: quedan los últimos números guardados.");
  return PROYECTO;
}
