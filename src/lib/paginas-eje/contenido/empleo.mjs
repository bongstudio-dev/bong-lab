// Páginas del eje en la plantilla E. Ver ../contenido.mjs.
// Becas: los dos programas, cada uno con su card (foto y texto) y sus datos en desplegables. La segunda card va con
// "filas-segunda", el bloque de color cuando ya hubo uno antes en la página (ver registro/empleo.mjs).
const M = "pagina-eje-capas/media/";

export const PAGINAS_EMPLEO = [
  {
    id: "becas", eje: "empleo-y-formacion", nombre: "Becas", forma: "plantas", foto: M + "becas-hero.webp",
    titulo: "Becas",
    bajada: "Acompañamos a jóvenes en la construcción de su proyecto de vida y en el tránsito hacia nuevas etapas educativas y laborales.",
    bloques: [
      { tipo: "filas", id: "educar-para-transformar", titulo: "Educar para Transformar", items: [
        { t: "Educar para Transformar", p: "Es un programa de becas que estimula la excelencia académica y fortalece la transición entre la secundaria, la universidad y el mundo laboral. En 2026 lo empezaron 30 estudiantes de la Escuela Técnica N° 1.", f: M + "becas-educar.webp" }] },
      { tipo: "desplegables", id: "datos-beca", titulo: "Lo que tenés que saber", items: [
        { t: "¿Quiénes pueden anotarse?", p: "Estudiantes del último año de la Escuela Técnica N° 1 de Ingeniero White y de la Tecnicatura Universitaria en Operaciones Industriales de la UNS." },
        { t: "¿Qué incluye?", p: "Apoyo económico y acompañamiento cercano, con charlas, talleres y espacios de intercambio con profesionales de Profertil." },
        { t: "¿Cómo me anoto?", p: "Con el formulario online, cuando abre la inscripción de cada año. Antes, leé las bases y condiciones." }] },
      { tipo: "filas-segunda", id: "experiencia-up", titulo: "Experiencia UP", items: [
        { t: "Experiencia UP", p: "Son pasantías de un año para estudiantes avanzados de la UNS y de la UTN Bahía Blanca. Te sumás a un equipo y aprendés con el acompañamiento de nuestros profesionales. No hace falta experiencia previa.", f: M + "becas-experiencia-up.webp" }] },
      { tipo: "desplegables", id: "datos-pasantia", titulo: "Lo que tenés que saber", items: [
        { t: "¿Qué carreras participan?", p: "En 2026, siete ingenierías (Química, Mecánica, Industrial, Electrónica, Electricista, Computación y Sistemas de Información), las licenciaturas en Química, Administración y Ciencias de la Computación, y Contador Público." },
        { t: "¿Cómo se trabaja y qué incluye?", p: "De lunes a viernes de 8 a 13. Incluye asignación estímulo, transporte, comedor, cobertura médica, vacaciones y días libres por estudio y por tu cumpleaños." },
        { t: "¿Cómo me postulo?", p: "En nuestro portal de empleo, cuando abre la convocatoria de cada año." }] },
    ],
    cierre: null,
  },
];
