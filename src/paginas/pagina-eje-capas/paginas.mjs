// Páginas que se arman con la plantilla E (capas) y lo propio de cada una en esta plantilla. El texto sale de
// src/lib/paginas-eje/contenido.mjs; acá van las fotos del diseño y los bloques que esta plantilla no muestra.
//
// hero     la foto del encabezado (escritorio y celular), desde /profertil/.
// fotos    la foto de cada tarjeta de un bloque "filas", por título de la tarjeta.
// hitos    la foto de cada año de la historia, por año.
// cortes   en escritorio, la palabra después de la que pasa de renglón el texto de cada año, por año (ajuste a ojo).
// sin      ids de bloques que esta página no lleva en la plantilla E.
// cierre   las Formas y las fotos de "Seguí explorando": las de las columnas del cierre de la portada del eje.
// valores  variante ?valores=fotos: el rótulo chico, la frase grande de abajo y la foto que se abre junto a cada valor al
//          pasar el mouse, por valor.
// formas   la Forma de una columna de "Seguí explorando" distinta a la de la portada, por título. Se suma a FORMAS_CIERRE.
const M = "pagina-eje-capas/media/";
const F = "sala-de-prensa/fotos/", PL = F + "planta-ingeniero-white/", UR = F + "urea/", CA = F + "profertil-en-el-campo/", TN = F + "terminales-norte/", BA = F + "oficinas-de-buenos-aires/";

// Las Formas de "Seguí explorando" que cambian respecto de la portada del eje, en todas las páginas de esta plantilla
// (una con más cuerpo).
// El id de la sección del menú (menu-sitio.js) de cada eje, cuando no es el mismo. Contacto no es una sección del menú:
// sus páginas van sin sección marcada en la barra y sin "Seguí explorando".
export const MENU_ID = { "empleo-y-formacion": "empleo" };
export const seccionDe = (MENU, eje) => MENU.secciones.find((s) => s.id === (MENU_ID[eje] || eje)) || null;

export const FORMAS_CIERRE = { "Personas, Cultura y Tecnología": "plantas" };

import { CAPAS_COMERCIAL } from "./capas/comercial.mjs";
import { CAPAS_SOSTENIBILIDAD } from "./capas/sostenibilidad.mjs";
import { CAPAS_EMPLEO } from "./capas/empleo.mjs";
import { CAPAS_CONTACTO } from "./capas/contacto.mjs";

export const CAPAS = {
  ...CAPAS_COMERCIAL, ...CAPAS_SOSTENIBILIDAD, ...CAPAS_EMPLEO, ...CAPAS_CONTACTO,
  "quienes-somos": {
    hero: M + "hero.webp", heroChica: M + "hero-chica.webp",
    fotos: { "Qué hacemos": M + "que-hacemos.webp", "Hacia dónde vamos": M + "hacia-donde-vamos.webp" },
    hitos: { "2001": M + "hito-2001.webp", "2012": M + "hito-2012.webp", "2015": M + "hito-2015.webp", "2019": M + "hito-2019.webp", "2026": M + "hito-2026.webp" },
    cortes: { "2001": "abrimos", "2012": "Puerto", "2015": "ampliación", "2026": "renovamos" },
    valores: { titulo: "Valores", linea: "Guían nuestras acciones y definen quiénes somos como empresa.", fotos: { "Compromiso": M + "valor-compromiso.webp", "Profesionalismo": M + "valor-profesionalismo.webp", "Transparencia": M + "valor-transparencia.webp",
      "Seguridad": M + "valor-seguridad.webp", "Cercanía": M + "valor-cercania.webp", "Sostenibilidad": M + "valor-sostenibilidad.webp", "Innovación": M + "valor-innovacion.webp" } },
  },
  produccion: {
    hero: PL + "14.webp",
    fotos: { "Para qué lo hacemos": CA + "05.webp", "Cómo es nuestra urea": UR + "02.webp" },
  },
  compliance: {
    hero: BA + "01.webp",
  },
  "ubicacion-y-logistica": {
    hero: TN + "01.webp",
  },
  "personas-cultura-y-tecnologia": {
    hero: PL + "07.webp",
  },
};
