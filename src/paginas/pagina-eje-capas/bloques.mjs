// Registro de los tipos de bloque de la plantilla E. La plantilla recorre los bloques de la página (contenido.mjs) y
// arma cada uno con el componente que corresponde a su tipo (y a su variante, si el registro la pide).
//
// Para sumar un tipo de bloque (contrato completo en SISTEMA.md):
//   1. Crear bloques/<Nombre>.astro, que recibe { b, e }: b es el bloque de contenido.mjs (tipo, id, titulo, items y
//      lo que el tipo traiga) y e lo propio de la página en paginas.mjs. Devuelve lo de adentro de la sección: la
//      plantilla pone el <section class="pq-bloque pq-bloque--<tipo>" id aria-labelledby="<id>-t">, así que el bloque
//      tiene que tener un elemento con id <id>-t (su titular, con Seccion, o uno oculto).
//   2. Crear bloques/<nombre>.css, que usa solo los tokens de sistema/tokens.css.
//   3. Sumar acá una línea { tipo, variante?, componente, css } y sacarlo de PENDIENTES.
import Filas from "./bloques/Filas.astro";
import filas from "./bloques/filas.css?raw";
import Anios from "./bloques/Anios.astro";
import anios from "./bloques/anios.css?raw";
import Valores from "./bloques/Valores.astro";
import valores from "./bloques/valores.css?raw";
import Personas from "./bloques/Personas.astro";
import personas from "./bloques/personas.css?raw";
import Cifras from "./bloques/Cifras.astro";
import cifras from "./bloques/cifras.css?raw";
import Pasos from "./bloques/Pasos.astro";
import pasos from "./bloques/pasos.css?raw";
import Contactos from "./bloques/Contactos.astro";
import contactos from "./bloques/contactos.css?raw";
import Desplegables from "./bloques/Desplegables.astro";
import desplegables from "./bloques/desplegables.css?raw";
import Docs from "./bloques/Docs.astro";
import docs from "./bloques/docs.css?raw";
import Lugares from "./bloques/Lugares.astro";
import lugares from "./bloques/lugares.css?raw";
import Mapa from "./bloques/Mapa.astro";
import mapa from "./bloques/mapa.css?raw";
import Lista from "./bloques/Lista.astro";
import lista from "./bloques/lista.css?raw";

// variante: si está, el bloque tiene que traer esa variante; si no está, sirve para cualquiera. El orden es el de su CSS
// en la página.
import { BLOQUES_COMERCIAL } from "./registro/comercial.mjs";
import { BLOQUES_SOSTENIBILIDAD } from "./registro/sostenibilidad.mjs";
import { BLOQUES_EMPLEO } from "./registro/empleo.mjs";
import { BLOQUES_FORMULARIO } from "./registro/formulario.mjs";
import { BLOQUES_PILA } from "./registro/pila.mjs";
import { BLOQUES_PROGRAMAS } from "./registro/programas.mjs";
import { BLOQUES_LEGAL } from "./registro/legal.mjs";
import { BLOQUES_SITEMAP } from "./registro/sitemap.mjs";
import { BLOQUES_SECCIONES } from "./registro/secciones.mjs";

export const BLOQUES = [
  { tipo: "filas", componente: Filas, css: filas },
  { tipo: "secuencia", variante: "anios", componente: Anios, css: anios },
  { tipo: "valores", componente: Valores, css: valores },
  { tipo: "fichas", variante: "personas", componente: Personas, css: personas },
  { tipo: "cifras", componente: Cifras, css: cifras },
  { tipo: "secuencia", variante: "pasos", componente: Pasos, css: pasos },
  { tipo: "fichas", variante: "contactos", componente: Contactos, css: contactos },
  { tipo: "desplegables", componente: Desplegables, css: desplegables },
  { tipo: "docs", componente: Docs, css: docs },
  { tipo: "fichas", variante: "lugares", componente: Lugares, css: lugares },
  { tipo: "fichas", variante: "mapa", componente: Mapa, css: mapa },
  { tipo: "lista", componente: Lista, css: lista },
  // Bloques y variantes nuevos de cada tanda, en su propio archivo de registro/. Van antes que los genéricos de su tipo
  // si traen variante (bloqueDe toma el primero que coincide): por eso se suman con unshift abajo.
];
BLOQUES.unshift(...BLOQUES_SECCIONES, ...BLOQUES_PILA, ...BLOQUES_FORMULARIO, ...BLOQUES_COMERCIAL, ...BLOQUES_SOSTENIBILIDAD, ...BLOQUES_EMPLEO, ...BLOQUES_PROGRAMAS, ...BLOQUES_LEGAL, ...BLOQUES_SITEMAP);

// Los que traen las páginas que vienen y todavía no tienen diseño en esta plantilla. Mientras estén acá, una página
// que los use no se arma (el build avisa cuál falta).
export const PENDIENTES = BLOQUES_FORMULARIO.length ? [] : ["formulario"];

const nombre = (b) => b.tipo + (b.variante ? "/" + b.variante : "");

// El registro de un bloque, o un error que dice qué falta.
export function bloqueDe(b, pagina) {
  const r = BLOQUES.find((x) => x.tipo === b.tipo && (!x.variante || x.variante === b.variante));
  if (r) return r;
  const pendiente = PENDIENTES.some((x) => x === b.tipo || x === nombre(b));
  throw new Error(`Plantilla E (${pagina}): el bloque "${b.id}" (${nombre(b)}) no tiene diseño en esta plantilla` +
    (pendiente ? ". Está en PENDIENTES: hay que diseñarlo y registrarlo (ver SISTEMA.md)." : ". Tipo desconocido: revisar contenido.mjs o registrarlo (ver SISTEMA.md)."));
}
