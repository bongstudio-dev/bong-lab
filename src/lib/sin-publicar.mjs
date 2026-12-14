import { PAGINAS_EJE } from "./paginas-eje/contenido.mjs";
import { CAPAS } from "../paginas/pagina-eje-capas/paginas.mjs";

// Las páginas de eje del sistema base (plantilla E, /profertil/<eje>/<pagina>/) que están en diseño y el Lab publicado todavía
// no tiene. Salen en el inicio con su propio estado, "En diseño, sin publicar".
//
// ANOTADAS es la lista que se ve también en el Lab publicado: el nombre (como en el mapa de arquitectura) y la dirección
// que va a tener. Ahí salen como texto, sin enlace, porque la página todavía no existe. Una página anotada que este armado
// ya trae se considera publicada y sale sola de la lista: al publicar una página no hace falta tocar nada acá.
// Una página nueva que se empieza a diseñar se suma a mano.
export const ANOTADAS = [
  { n: "Servicios", ruta: "comercial/servicios/" },
  { n: "Atención regional", ruta: "comercial/atencion-regional/" },
  { n: "Innovación y desarrollo", ruta: "comercial/innovacion-y-desarrollo/" },
  { n: "AgroHub", ruta: "comercial/agrohub/" },
  { n: "Certificaciones", ruta: "sostenibilidad/certificaciones/" },
  { n: "Cuidado ambiental", ruta: "sostenibilidad/cuidado-ambiental/" },
  { n: "Comunidad", ruta: "sostenibilidad/comunidad/" },
  { n: "Club de Huertas", ruta: "sostenibilidad/club-de-huertas/" },
  { n: "Visitas a Planta", ruta: "sostenibilidad/visitas-a-planta/" },
  { n: "Becas", ruta: "empleo-y-formacion/becas/" },
  { n: "Contacto directo", ruta: "contacto/contacto-directo/" },
  { n: "Solicitar interferencias", ruta: "contacto/solicitar-interferencias/" },
];

// En el armado local, además, las páginas que este armado trae y el Lab publicado no (dan 404): esas sí llevan enlace, a la
// versión local. En GitHub Actions el armado es la publicación misma, así que ahí quedan solo las anotadas que no trae.
// Si el Lab no responde, quedan las anotadas: el armado no se frena.
const LAB = "https://bongstudio-dev.github.io/bong-lab/profertil/";
let memo;

export function leerSinPublicar() {
  return (memo ??= buscar());
}

async function buscar() {
  const armadas = PAGINAS_EJE.filter((p) => CAPAS[p.id]).map((p) => ({ n: p.nombre, ruta: p.eje + "/" + p.id + "/" }));
  const rutas = new Set(armadas.map((p) => p.ruta));
  const anotadas = ANOTADAS.filter((p) => !rutas.has(p.ruta)).map((p) => ({ n: p.n, ruta: p.ruta, enlace: false }));
  if (process.env.GITHUB_ACTIONS) return anotadas;
  try {
    const estados = await Promise.all(armadas.map(async (p) => {
      const r = await fetch(LAB + p.ruta, { method: "HEAD", signal: AbortSignal.timeout(10000) });
      if (r.status !== 404 && !r.ok) throw new Error(p.ruta + " respondió " + r.status);
      return r.status === 404;
    }));
    return [...armadas.filter((_, i) => estados[i]).map((p) => ({ ...p, enlace: true })), ...anotadas];
  } catch (e) {
    memo = undefined;   // que el próximo pedido vuelva a probar
    console.warn("[sin publicar] El Lab publicado no respondió (" + e.message + "): quedan solo las páginas anotadas.");
    return anotadas;
  }
}
