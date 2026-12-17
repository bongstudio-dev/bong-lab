/* Contenido real del Reporte de Sostenibilidad 2025 (rs.profertil.com.ar), compartido por build.js y build-v2.js. */
const PDF = "https://rs.profertil.com.ar/wp-content/uploads/2026/07/Reporte-Sostenibilidad-2025-Profertil-FINAL.pdf";
const nb = t => t.replace(/USD /g, "USD\u00a0").replace(/ %/g, "\u00a0%");
const BLOQUES = [
  { cat: "ambiental", paleta: "verde", datos: [
    ["Inversión", "USD 3,5", "millones de inversión ambiental"],
    ["Emisiones evitadas", "2,9", "M t CO₂"],
    ["Consumo específico de agua", "8,5", "m³/t de urea"],
    ["Consumo específico de energía", "28,6", "MMBTU/t de urea"]] },
  { cat: "social", paleta: "azul", datos: [
    ["TRI", "0,16", "accidentes laborables reportables por 200.000 horas trabajadas"],
    ["Equipo", "386", "colaboradores (25 % mujeres, 75 % hombres)"],
    ["Capacitación", "29.737", "horas totales de capacitación (77 horas por persona)"],
    ["Llegamos a casi", "60.000", "visitantes en nuestra planta desde 2001", "2001-2025"]] },
  { cat: "economico", paleta: "amarillo", datos: [
    ["Ventas", "1,2", "millones de toneladas de productos vendidas"],
    ["Facturación", "USD 601", "millones de facturación"],
    ["EBITDA", "USD 198", "millones EBITDA"],
    ["Mercado doméstico", "45 %", "de participación del mercado doméstico de urea"]] }
];
const CAPS = [
  ["Resumen ejecutivo: hitos y desempeño", "Un recorrido ágil por nuestro perfil, fortalezas, resultados y expectativas de desarrollo. Encontrá también información sobre nuestras certificaciones y las distinciones que avalan nuestra búsqueda constante de la excelencia.", 8],
  ["Acerca de Profertil: nuestra identidad", "Conocé quiénes somos, qué hacemos y cómo lo hacemos. Te invitamos a recorrer nuestra historia, el modelo de negocio que nos impulsa y nuestra cadena de valor. Encontrá también el detalle de nuestras operaciones, productos y servicios, y el Sistema Integrado de Gestión que garantiza nuestra excelencia.", 25],
  ["Gestión sostenible y estratégica", "Descubrí cómo ponemos a la sostenibilidad en el centro de nuestras decisiones. En este capítulo detallamos nuestra estrategia ASG, el análisis de doble materialidad, la gestión de riesgos y el diálogo constante con nuestros grupos de interés para construir alianzas sólidas y responsables.", 51],
  ["Gestión ambiental y proceso responsable", "Detallamos nuestro compromiso con el cuidado del planeta: desde la gestión eficiente del agua, la energía y las emisiones, hasta el cuidado de la biodiversidad. Conocé cómo invertimos en tecnología y capacitación para asegurar un proceso productivo responsable y alineado con los más altos marcos regulatorios.", 70],
  ["Nuestro equipo: el corazón de la compañía", "Conocé cómo potenciamos el talento y la cultura de nuestros/as colaboradores/as. Te contamos sobre nuestros ejes estratégicos en recursos humanos, la gestión de la salud y la seguridad ocupacional, y los servicios que brindamos para asegurar el bienestar y el compromiso de nuestros equipos.", 93],
  ["Nuestra comunidad: creciendo codo a codo", "Un espacio dedicado a nuestro vínculo con las comunidades en las que operamos. Descubrí nuestros programas de educación, salud, deportes y la respuesta ante la inundación histórica, junto con iniciativas emblemáticas como el programa Creciendo en Comunidad y la Mesa de Proyectos.", 111],
  ["Gobierno corporativo, ética y transparencia", "La integridad es parte de nuestro ADN. Aquí encontrás información sobre nuestro Directorio, el Código de Ética, nuestros procesos de Compliance y Ciberseguridad. Te mostramos cómo nuestros valores y el cumplimiento legal guían cada paso de nuestra gestión corporativa.", 124],
  ["Desempeño económico y mercado", "Analizá nuestra solidez financiera y nuestro impacto en el mercado argentino de fertilizantes. Presentamos el detalle de nuestra producción, facturación e inversiones ambientales, reflejando cómo transformamos la rentabilidad en valor para toda la cadena productiva.", 138],
  ["Anexos y datos técnicos", "Para quienes buscan profundizar en el dato técnico, aquí se encuentra el respaldo de nuestra gestión. Accedé a los índices de contenidos GRI y SASB, tablas de indicadores, temas materiales y la metodología de elaboración de este reporte, entre otras.", 146]
];
module.exports = { PDF, nb, BLOQUES, CAPS };
