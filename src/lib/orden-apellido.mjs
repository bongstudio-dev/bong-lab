// Orden alfabético de personas por apellido, para listas como el Equipo de Dirección.
//
// Criterio:
// - El título (Ing., Lic., Dr., Cr., Cdor., Bqco., etc.) se muestra pero no cuenta para el orden: es cualquier palabra
//   del principio del nombre que termina en punto.
// - El apellido es la última palabra del nombre. Si es compuesto o lleva partícula, se indica en la ficha con `apellido`
//   tal como se escribe ("Pérez Companc", "de la Fuente").
// - Las partículas del principio del apellido (de, del, de la, de los, de las) no cuentan: "de la Fuente" ordena por la F.
//   Es el criterio de los índices y catálogos en español.
// - Se compara como en un diccionario: sin distinguir mayúsculas ni tildes, y la ñ después de la n.
// - Las fichas con `fijo: true` (por ejemplo, la máxima autoridad) quedan primero, en el orden en que están escritas.
// - A igual apellido, desempata el nombre.

const COMPARAR = new Intl.Collator("es", { sensitivity: "base" }).compare;
const PARTICULA = /^(de|del)\s+((la|las|los)\s+)?/i;

const sinTitulo = (nombre) => nombre.trim().replace(/^(\S+\.\s+)+/, "");

export function claveApellido(ficha) {
  const nombre = sinTitulo(ficha.t);
  const apellido = ficha.apellido ?? nombre.split(/\s+/).pop();
  return apellido.replace(PARTICULA, "");
}

export function ordenarPorApellido(fichas) {
  const fijas = fichas.filter((f) => f.fijo);
  const resto = fichas.filter((f) => !f.fijo);
  resto.sort((a, b) => COMPARAR(claveApellido(a), claveApellido(b)) || COMPARAR(sinTitulo(a.t), sinTitulo(b.t)));
  return [...fijas, ...resto];
}
