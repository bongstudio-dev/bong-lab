// Bloques nuevos o variantes de esta tanda (ver ../bloques.mjs).
// formulario: una consulta, una inscripción o una visita con turno (variantes turno, inscripcion, contacto e
// interferencias, con sus campos en el componente).
import Formulario from "../bloques/Formulario.astro";
import formulario from "../bloques/formulario.css?raw";

export const BLOQUES_FORMULARIO = [{ tipo: "formulario", componente: Formulario, css: formulario }];
