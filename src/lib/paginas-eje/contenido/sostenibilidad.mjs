// Páginas del eje Sostenibilidad en la plantilla E. Ver ../contenido.mjs. Textos del blueprint de contenido; fotos de la
// Sala de prensa (rutas desde /profertil/).
const F = "sala-de-prensa/fotos/";
const PL = F + "planta-ingeniero-white/", UR = F + "urea/", VI = F + "vida-para-tierra/";
// Fotos de la huerta (sesión Huerta Profertil del sistema de marca) y de los programas comunitarios (cuadernos 2026), recortadas para esta plantilla.
const M = "pagina-eje-capas/media/";
const WP = "https://www.profertil.com.ar/wp-content/uploads/";

export const PAGINAS_SOSTENIBILIDAD = [
  {
    id: "certificaciones", eje: "sostenibilidad", nombre: "Certificaciones", forma: "industria", foto: PL + "16.webp",
    titulo: "Certificaciones",
    bajada: "Trabajamos con un sistema integrado de gestión, que auditan nuestros procesos internos, los accionistas y auditores independientes.",
    bloques: [
      { tipo: "lista", variante: "normas", id: "normas-iso", titulo: "Normas ISO", items: [
        { t: "ISO 9001", p: "Calidad.", icono: M + "certificaciones-iso-9001.svg" },
        { t: "ISO 14001", p: "Medioambiente.", icono: M + "certificaciones-iso-14001.svg" },
        { t: "ISO 45001", p: "Seguridad y salud ocupacional.", icono: M + "certificaciones-iso-45001.svg" },
        { t: "ISO 50001", p: "Energía.", icono: M + "certificaciones-iso-50001.svg" }] },
      // Los ODS que prioriza Profertil, en los tres niveles del Reporte de Sostenibilidad 2025 (4.2, página 54).
      // Íconos oficiales en español de Naciones Unidas (un.org/sustainabledevelopment/es), sin modificar.
      { tipo: "lista", variante: "ods", id: "ods", titulo: "Objetivos de Desarrollo Sostenible",
        linea: "Nuestra estrategia está alineada con los Objetivos de Desarrollo Sostenible de la Agenda 2030 de Naciones Unidas. Priorizamos nueve, según nuestros impactos y lo que esperan nuestros grupos de interés.",
        nota: "Usamos los íconos de los ODS con fines informativos. Su uso no implica que las Naciones Unidas respalden a Profertil ni a sus productos.",
        guia: { t: "Guía de uso de los ODS de Naciones Unidas (PDF, en inglés)", u: "https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/01/SDG_Guidelines_AUG_2019_Final.pdf" },
        items: [
        { t: "Primer nivel", p: "Nuestro propósito: nutrir la tierra de forma sostenible.", ods: [{ n: 2, t: "Hambre cero", src: M + "certificaciones-ods-02.webp" }] },
        { t: "Segundo nivel", p: "Con impacto ambiental, social y económico en nuestras operaciones.", ods: [{ n: 8, t: "Trabajo decente y crecimiento económico", src: M + "certificaciones-ods-08.webp" }, { n: 12, t: "Producción y consumo responsables", src: M + "certificaciones-ods-12.webp" }, { n: 13, t: "Acción por el clima", src: M + "certificaciones-ods-13.webp" }] },
        { t: "Tercer nivel", p: "Dan bases sólidas a nuestro desempeño.", ods: [{ n: 5, t: "Igualdad de género", src: M + "certificaciones-ods-05.webp" }, { n: 6, t: "Agua limpia y saneamiento", src: M + "certificaciones-ods-06.webp" }, { n: 7, t: "Energía asequible y no contaminante", src: M + "certificaciones-ods-07.webp" }, { n: 9, t: "Industria, innovación e infraestructura", src: M + "certificaciones-ods-09.webp" }, { n: 17, t: "Alianzas para lograr los objetivos", src: M + "certificaciones-ods-17.webp" }] }] },
      { tipo: "filas", variante: "reconocimientos", id: "reconocimientos", titulo: "Otros reconocimientos", items: [
        { t: "Huella de carbono verificada", p: "En 2026 una auditoría independiente verificó la huella de nuestra urea granulada, 777,8 kg de CO2 equivalente por tonelada. Es un 42% menor al promedio de 59 publicaciones internacionales.", f: UR + "01.webp",
          logo: { src: M + "certificaciones-scs.webp", ancho: 320, alto: 465, fondo: "sello", alt: "SCS Global Services, huella de carbono de producto verificada de la cuna a la puerta" } },
        { t: "Protect & Sustain", p: "Es la máxima certificación a la que puede aspirar una planta como la nuestra. La otorga la Asociación Internacional de Fertilizantes (IFA) y reconoce el manejo integral del fertilizante durante todo su ciclo de vida. La obtuvimos en 2019.", f: UR + "05.webp",
          logo: { src: M + "certificaciones-protect-sustain.webp", ancho: 800, alto: 252, fondo: "papel", alt: "Protect & Sustain de la IFA" } },
        { t: "Cuidado Responsable", p: "Desde 2005 adherimos al Programa de Cuidado Responsable del Medio Ambiente, que administra la Cámara de Industrias Químicas y Petroquímicas y se audita de manera bienal.", f: VI + "20.webp",
          logo: { src: M + "certificaciones-pcrma.webp", ancho: 640, alto: 480, fondo: "papel", alt: "Programa de Cuidado Responsable del Medio Ambiente" } },
        { t: "Programa Argentino de Carbono Neutro", p: "Es un programa privado de adhesión voluntaria que trabaja sobre la huella de carbono de los alimentos, las bebidas y las bioenergías que exporta el país. Participamos en la Mesa de trigo y en la Mesa de maíz y sorgo.", f: VI + "13.webp",
          logo: { src: M + "certificaciones-pacn.webp", ancho: 343, alto: 145, alt: "Programa Argentino de Carbono Neutro" } }] },
      // Los dos PDF, tal como están publicados en el sitio actual.
      { tipo: "docs", id: "documentos", titulo: "Certificados y política", items: [
        { t: "Política Integrada", u: WP + "2023/10/POLITICA-INTEGRADA-DE-CALIDAD-MEDIO-AMBIENTE-SEGURIDAD-SALUD-OCUPACIONAL-Y-ENERGIA.pdf" },
        { t: "Certificado de Cuidado Responsable 2025", u: WP + "2025/12/Profertil-Cert.-PCRMA-2025.pdf" }] },
    ],
    cierre: null,
  },
  {
    id: "cuidado-ambiental", eje: "sostenibilidad", nombre: "Cuidado ambiental", forma: "hoja", foto: VI + "14.webp",
    titulo: "Cuidado ambiental",
    bajada: "Producimos de manera eficiente, segura y responsable, con foco en la transición energética y el uso racional de los recursos.",
    bloques: [
      { tipo: "cifras", id: "resultados", titulo: "Resultados", items: [
        { n: "76%", t: "de la electricidad comprada en 2024, renovable" },
        { n: "Casi 40%", t: "menos huella de carbono en la urea desde 2014" },
        { n: "6", t: "aspectos ambientales que monitoreamos" }] },
      { tipo: "filas", id: "como-lo-hacemos", titulo: "Cómo lo hacemos", items: [
        { t: "Energía del viento", p: "Desde 2020 el parque eólico Los Teros, de YPF Luz, abastece buena parte de la energía de la planta. Es un acuerdo de largo plazo. También usamos gas residual del proceso en lugar de combustibles tradicionales.", f: VI + "04.webp" },
        { t: "Lo que medimos", p: "Monitoreamos la calidad del aire, el nivel sonoro, las emisiones gaseosas, el agua subterránea, el estuario de Bahía Blanca y los efluentes líquidos.", f: PL + "12.webp" },
        { t: "Preparados junto a la comunidad", p: "Las plantas tienen monitoreos, controles y alarmas. Entrenamos brigadas propias y trabajamos con los servicios de emergencia de cada localidad, para planificar la respuesta antes de que haga falta.", f: PL + "19.webp" }] },
      { tipo: "secuencia", id: "bolsa-vacia", titulo: "Qué hacer con la bolsa vacía", variante: "pasos", items: [
        { t: "Vaciala bien", p: "Que quede la menor cantidad posible de producto." },
        { t: "Dale otro uso", p: "Sirve para productos compatibles, como macetón o para residuos. No es apta para alimentos." },
        { t: "Reciclala", p: "Es de polipropileno. Llevala a un lugar habilitado o tratala como residuo no peligroso." }] },
    ],
    cierre: { frase: "Todos los datos, año por año, están en nuestro Reporte de Sostenibilidad.", boton: "Ver el Reporte" },
  },
  {
    id: "comunidad", eje: "sostenibilidad", nombre: "Comunidad", forma: "plantas", foto: M + "comunidad-hero.webp",
    titulo: "Comunidad",
    bajada: "Trabajamos codo a codo con las comunidades donde estamos presentes, porque buscamos ser buenos vecinos y crecer juntos.",
    bloques: [
      { tipo: "cifras", id: "numeros", titulo: "El vínculo en números", items: [
        { n: "60 mil", t: "personas visitaron la planta desde 2001" },
        { n: "+20", t: "organizaciones pasaron por la Mesa de Proyectos" },
        { n: "+250", t: "docentes hicieron los talleres de huerta" }] },
      // Variante enlaces: las cards de Visitas a Planta y Club de Huertas llevan a su página (r, ruta desde /profertil/).
      { tipo: "filas", id: "programas", titulo: "Los cuatro programas", variante: "enlaces", items: [
        { t: "Visitas a Planta", p: "Desde 2001 mostramos las instalaciones de la planta a instituciones educativas, vecinos y organizaciones sociales, priorizando el diálogo y la transparencia. Recibimos a más de 2.000 visitantes por año.", f: PL + "13.webp", r: "sostenibilidad/visitas-a-planta/" },
        { t: "Club de Huertas", p: "Con los talleres, docentes llevan a las aulas la experiencia de realizar una huerta y motivan a sus estudiantes a hacer la suya en casa. Así, la experiencia de crear alimentos se multiplica por toda la ciudad.", f: M + "huerta-cosecha.webp", r: "sostenibilidad/club-de-huertas/" },
        { t: "Creciendo en Comunidad", p: "Es un programa de formación de líderes sociales que fortalece organizaciones de Ingeniero White y Bahía Blanca. Genera un espacio de aprendizaje, desarrollo y diálogo en pos del bienestar de la comunidad.", f: M + "comunidad-creciendo.webp" },
        { t: "Mesa de Proyectos", p: "Nació en 2015. Es un espacio democrático donde organizaciones de Ingeniero White desarrollan proyectos que mejoran la calidad de vida y embellecen el lugar. Cada institución tiene un voto, igual que Profertil.", f: M + "comunidad-mesa.webp" }] },
      { tipo: "simple", id: "lo-que-hicimos", titulo: "Lo que hicimos juntos", items: [
        { t: "El monumento de acceso a Ingeniero White." },
        { t: "La puesta en valor del Anfiteatro Tulio Angelozzi." },
        { t: "Los cestos para separación de residuos." },
        { t: "Los murales en la Escuela Técnica N° 1." }] },
    ],
    cierre: { frase: "Si tenés una consulta, una sugerencia o un reclamo, queremos escucharte.", boton: "Ir a Contacto directo" },
  },
  {
    id: "club-de-huertas", eje: "sostenibilidad", nombre: "Club de Huertas", forma: "plantas", foto: UR + "06.webp",
    titulo: "Club de Huertas",
    bajada: "Te acompañamos para que entre todos sigamos dándole más vida a la tierra, cuidando y protegiendo nuestros suelos.",
    bloques: [
      // Variante etapas: una historia en bloques cortos. n es el año (o "Hoy") y t, el nombre de la etapa.
      { tipo: "secuencia", id: "historia", titulo: "Cómo fue creciendo", variante: "etapas", items: [
        { n: "2016", t: "Los primeros talleres", p: "Empezamos a capacitar a docentes en la importancia de la fertilización del suelo y a promover la construcción de huertas escolares." },
        { n: "2019", t: "Un reconocimiento", p: "El programa ganó el Eikon de Oro en Sustentabilidad en Educación. Ya había convocado a 200 docentes de nivel inicial, primario y especial." },
        { n: "2020", t: "Talleres virtuales", p: "Rediseñamos los talleres para hacerlos 100% virtuales, y decenas de docentes de la ciudad y la zona se formaron en huertas urbanas." },
        { n: "Hoy", t: "El Club", p: "El Club de Huertas está abierto a la comunidad. Es parte del programa, junto con Huerta en tu patio, Huerta en tu comunidad y Huerta en tu casa." }] },
      // Por qué hacer huerta y Talleres, dos cards del mismo bloque azul.
      { tipo: "filas", id: "huerta", titulo: "Por qué hacer huerta", items: [
        { t: "Mucho más que alimentos", p: "A través de las huertas también se cultivan valores, como el respeto por el medioambiente, el trabajo en equipo y una actitud novedosa hacia el conocimiento a través de la experiencia.", f: M + "huerta-tomates.webp" },
        { t: "Talleres para docentes", p: "Son para docentes que quieran recrear la experiencia de crear alimentos junto a sus estudiantes. Ofrecen formación en compostaje, nutrición del suelo y buenas prácticas agronómicas, con un canal de acompañamiento permanente.", f: M + "huerta-plantines.webp" }] },
      { tipo: "formulario", id: "inscripcion", titulo: "¿Te interesa sumarte?", variante: "inscripcion",
        linea: "Preinscribite para que te avisemos cuando abramos una nueva edición.",
        campos: ["Nombre y apellido", "DNI", "Nivel (inicial o primaria)", "Escuela", "Ciudad", "Teléfono", "Mail"],
        gracias: "¡Gracias! Te vamos a avisar cuando abramos una nueva edición." },
    ],
    cierre: null,
  },
];
