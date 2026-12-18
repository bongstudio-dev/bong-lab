// Páginas del eje Sostenibilidad en la plantilla E. Ver ../contenido.mjs. Textos del blueprint de contenido; fotos de la
// Sala de prensa (rutas desde /profertil/).
const F = "sala-de-prensa/fotos/";
const PL = F + "planta-ingeniero-white/", UR = F + "urea/", VI = F + "vida-para-tierra/";
// Fotos de la huerta (sesión Huerta Profertil del sistema de marca) y de los programas comunitarios (cuadernos 2026), recortadas para esta plantilla.
const M = "pagina-eje-capas/media/";
const WP = "https://www.profertil.com.ar/wp-content/uploads/";
// Objetivos de Desarrollo Sostenible: los íconos oficiales en español de Naciones Unidas, los mismos de Certificaciones.
// d: qué busca cada objetivo, con las palabras de Naciones Unidas (se lee al pasar el mouse por el ícono).
const ODS = {
  2: ["Hambre cero", "Poner fin al hambre, lograr la seguridad alimentaria y la mejora de la nutrición y promover la agricultura sostenible."],
  4: ["Educación de calidad", "Garantizar una educación inclusiva, equitativa y de calidad y promover oportunidades de aprendizaje durante toda la vida para todos."],
  5: ["Igualdad de género", "Lograr la igualdad entre los géneros y empoderar a todas las mujeres y las niñas."],
  6: ["Agua limpia y saneamiento", "Garantizar la disponibilidad de agua y su gestión sostenible y el saneamiento para todos."],
  7: ["Energía asequible y no contaminante", "Garantizar el acceso a una energía asequible, segura, sostenible y moderna para todos."],
  8: ["Trabajo decente y crecimiento económico", "Promover el crecimiento económico sostenido, inclusivo y sostenible, el empleo pleno y productivo y el trabajo decente para todos."],
  9: ["Industria, innovación e infraestructura", "Construir infraestructuras resilientes, promover la industrialización inclusiva y sostenible y fomentar la innovación."],
  12: ["Producción y consumo responsables", "Garantizar modalidades de consumo y producción sostenibles."],
  13: ["Acción por el clima", "Adoptar medidas urgentes para combatir el cambio climático y sus efectos."],
  17: ["Alianzas para lograr los objetivos", "Fortalecer los medios de implementación y revitalizar la Alianza Mundial para el Desarrollo Sostenible."] };
const ods = (...ns) => ns.map((n) => ({ n, t: ODS[n][0], d: ODS[n][1], src: M + "certificaciones-ods-" + String(n).padStart(2, "0") + ".webp" }));

export const PAGINAS_SOSTENIBILIDAD = [
  {
    id: "certificaciones", eje: "sostenibilidad", nombre: "Certificaciones", forma: "industria", foto: PL + "16.webp",
    titulo: "Certificaciones",
    bajada: "Trabajamos con un sistema integrado de gestión, que auditan nuestros procesos internos, los accionistas y auditores independientes.",
    bloques: [
      // Marcas de certificación de Bureau Veritas, sin modificar. ISO 9001, 14001 y 45001 comparten una sola marca.
      // Alcances: Reporte de Sostenibilidad 2023, páginas 37 y 38. Tienen que coincidir con los certificados vigentes.
      { tipo: "lista", variante: "normas-marcas", id: "normas-iso", titulo: "Normas ISO", items: [
        { marca: { src: M + "certificaciones-bv-iso-9001-14001-45001.svg", ancho: 200, alto: 72, alt: "Marca de certificación de Bureau Veritas: ISO 9001, ISO 14001 e ISO 45001" },
          normas: [
            { t: "ISO 9001", p: "Calidad." },
            { t: "ISO 14001", p: "Medioambiente." },
            { t: "ISO 45001", p: "Seguridad y salud ocupacional." }],
          alcance: "Alcanzan a nuestros procesos de producción, logística y comercialización, en la planta de Bahía Blanca y las terminales de San Nicolás y Puerto General San Martín." },
        { marca: { src: M + "certificaciones-bv-iso-50001.svg", ancho: 200, alto: 72, alt: "Marca de certificación de Bureau Veritas: ISO 50001" },
          normas: [{ t: "ISO 50001", p: "Energía." }],
          alcance: "Alcanza a nuestra planta de producción de Ingeniero White." }] },
      // Los ODS que prioriza Profertil, en los tres niveles del Reporte de Sostenibilidad 2025 (4.2, página 54).
      // Íconos oficiales en español de Naciones Unidas (un.org/sustainabledevelopment/es), sin modificar.
      { tipo: "lista", variante: "ods", id: "ods", titulo: "Objetivos de Desarrollo Sostenible",
        linea: "Nuestra estrategia está alineada con los Objetivos de Desarrollo Sostenible de la Agenda 2030 de Naciones Unidas. Priorizamos nueve, según nuestros impactos y lo que esperan nuestros grupos de interés.",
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
      { tipo: "filas", id: "como-lo-hacemos", titulo: "Cómo lo hacemos", variante: "pantalla", items: [
        { forma: "ondas", t: "Energía del viento", p: "Desde 2020 el parque eólico Los Teros, de YPF Luz, abastece buena parte de la energía de la planta. Es un acuerdo de largo plazo. También usamos gas residual del proceso en lugar de combustibles tradicionales.", f: VI + "04.webp" },
        { forma: "lupa", t: "Lo que medimos", p: "Monitoreamos la calidad del aire, el nivel sonoro, las emisiones gaseosas, el agua subterránea, el estuario de Bahía Blanca y los efluentes líquidos.", f: PL + "12.webp" },
        { forma: "escudo", t: "Preparados junto a la comunidad", p: "Las plantas tienen monitoreos, controles y alarmas. Entrenamos brigadas propias y trabajamos con los servicios de emergencia de cada localidad, para planificar la respuesta antes de que haga falta.", f: PL + "19.webp" }] },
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
      // Variante enlaces: las cards que tienen página propia llevan a ella (r, ruta desde /profertil/). ods: los Objetivos
      // de Desarrollo Sostenible a los que aporta cada programa, como los publica Profertil.
      { tipo: "filas", id: "programas", titulo: "Los cinco programas", variante: "enlaces", items: [
        { t: "Visitas a Planta", p: "Desde 2001 mostramos las instalaciones de la planta a instituciones educativas, vecinos y organizaciones sociales, priorizando el diálogo y la transparencia. Recibimos a más de 2.000 visitantes por año.", f: M + "comunidad-visitas.webp", r: "sostenibilidad/visitas-a-planta/", ods: ods(12, 17) },
        { t: "Club de Huertas", p: "Con los talleres, docentes llevan a las aulas la experiencia de realizar una huerta y motivan a sus estudiantes a hacer la suya en casa. Así, la experiencia de crear alimentos se multiplica por toda la ciudad.", f: M + "comunidad-huertas.webp", r: "sostenibilidad/club-de-huertas/", ods: ods(2, 4, 13, 17) },
        { t: "Creciendo en Comunidad", p: "Es un programa de formación de líderes sociales que fortalece organizaciones de Ingeniero White y Bahía Blanca. Genera un espacio de aprendizaje, desarrollo y diálogo en pos del bienestar de la comunidad.", f: M + "comunidad-creciendo.webp", r: "sostenibilidad/creciendo-en-comunidad/", ods: ods(4, 8, 17) },
        { t: "Mesa de Proyectos", p: "Nació en 2015. Es un espacio democrático donde organizaciones de Ingeniero White desarrollan proyectos que mejoran la calidad de vida y embellecen el lugar. Cada institución tiene un voto, igual que Profertil.", f: M + "comunidad-mesa.webp", r: "sostenibilidad/mesa-de-proyectos/", ods: ods(8, 17) },
        { t: "Educar para Transformar", p: "Es un programa de becas para estudiantes del último año de la Escuela Técnica N° 1 de Ingeniero White y de la Tecnicatura Universitaria en Operaciones Industriales de la UNS. Estimula la excelencia académica y acompaña el paso de la secundaria a la universidad y al mundo laboral.", f: M + "becas-educar.webp", r: "empleo-y-formacion/becas/", ods: ods(4, 5, 17) }] },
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
  {
    // Programa comunitario, con la estructura de Mesa de Proyectos: los pasos, las fotos y una lista que cierra. Las
    // fotos van a pantalla completa con la Forma de cada tema (filas/pantalla) en lugar de la galería, y el recorrido, en
    // una lista con fotos que lleva a la Mesa. No lleva hitos: el cuaderno solo fecha el inicio. Textos del cuaderno Creciendo en Comunidad 2026 (páginas 02, 05, 07, 08 y 10); el de
    // "Crecer juntos" es textual. Fotos del banco de los cuadernos.
    id: "creciendo-en-comunidad", eje: "sostenibilidad", nombre: "Creciendo en Comunidad", forma: "circulos", foto: M + "creciendo-hero.webp",
    titulo: "Creciendo en Comunidad",
    bajada: "Es un programa de formación que impulsamos desde 2012. Acompaña a organizaciones sociales de Ingeniero White y a sus líderes con espacios de capacitación, reflexión y encuentro.",
    nota: "Su propósito es fortalecer capacidades y promover el trabajo en red. Deja herramientas para desarrollar proyectos sostenibles frente a los desafíos de la comunidad y contribuye a fortalecer el tejido social.",
    bloques: [
      { tipo: "secuencia", id: "que-hacemos", titulo: "Qué hacemos", variante: "pasos", items: [
        { t: "Aprender en conjunto", p: "Generamos espacios de formación y talleres participativos para aprender, reflexionar y construir en conjunto." },
        { t: "Fortalecer la gestión", p: "Brindamos herramientas para la gestión institucional y el trabajo voluntario, y acompañamos el crecimiento de las organizaciones." },
        { t: "Armar planes de acción", p: "Acompañamos a las organizaciones sociales a construir sus planes de acción para que logren sus objetivos." },
        { t: "Compartir experiencias", p: "Promovemos el intercambio entre instituciones, que fortalece los vínculos, los aprendizajes compartidos y el trabajo en red." }] },
      { tipo: "filas", id: "trabajo-en-red", titulo: "El programa en fotos", variante: "pantalla", items: [
        { forma: "plantas", t: "Crecer juntos", p: "Crecer no es solo adquirir conocimientos, es animarse a pensar juntos, tender la mano al otro, fortalecer lazos y mirar la comunidad con nuevos ojos, construyendo un lugar más solidario y lleno de posibilidades.", f: M + "creciendo-pantalla-crecer-juntos.webp", alt: "Dos manos sostienen una tarjeta que pregunta cómo o por qué me involucré en lo social.", foco: "42% 50%" },
        { forma: "circulos", t: "El encuentro", p: "El programa nació para acompañar el fortalecimiento de las organizaciones y con el tiempo dio lugar a algo más profundo. En cada instancia se fue tejiendo confianza, para conocernos mejor, reflexionar en conjunto y crecer a partir de las experiencias compartidas.", f: M + "creciendo-pantalla-encuentro.webp", fChica: M + "creciendo-pantalla-encuentro-chica.webp", alt: "Una participante se ríe mientras comparte un papel con otra en una mesa de trabajo." },
        { forma: "capas", t: "Trabajo en red", p: "La red de organizaciones de Ingeniero White consolidó un ámbito que trascendió la formación inicial y habilitó nuevos modos de trabajo colaborativo, con desafíos pensados y asumidos de manera colectiva.", f: M + "creciendo-pantalla-red.webp", alt: "Tarjetas con dibujos de brotes y notas escritas a mano sobre un mapa ilustrado.", foco: "60% 50%" },
        { forma: "sol", t: "Hoy", p: "Creciendo en Comunidad sigue encontrando en la capacitación y la formación continua una oportunidad para reunirnos, proyectar y fortalecer, día a día, una comunidad comprometida con el bien común.", f: M + "creciendo-pantalla-hoy.webp", fChica: M + "creciendo-pantalla-hoy-chica.webp", alt: "Una mujer sonríe mientras habla con un micrófono." }] },
      { tipo: "lista", id: "recorrido", titulo: "Un camino que siembra conocimiento y cosecha cambios", variante: "fotos", items: [
        { t: "El primer paso", p: "En Creciendo en Comunidad, líderes y organizaciones fortalecen capacidades, construyen vínculos y aprenden a trabajar en conjunto.", f: M + "creciendo-recorrido-primer-paso.webp" },
        { t: "Mesa de Proyectos", p: "Quienes completan el proceso pueden integrarse a este espacio de colaboración, donde las ideas se transforman en acciones concretas que impulsan el desarrollo de Ingeniero White.", f: M + "creciendo-recorrido-mesa.webp", r: "sostenibilidad/mesa-de-proyectos/" }] },
    ],
    cierre: null,
  },
  {
    // Programa comunitario: no lleva los bloques de siempre en primer plano. Galería con el carrusel de la librería y
    // hitos con foto flotante (bloques galeria e hitos, registro/programas.mjs). Textos y fotos del cuaderno Mesa de
    // Proyectos 2026; los años que el cuaderno no dice salen de las notas de Novedades (anfiteatro 2017, monumento
    // 2024, 10 años 2025). Fotos del banco de los cuadernos (sin las generadas o agrandadas).
    id: "mesa-de-proyectos", eje: "sostenibilidad", nombre: "Mesa de Proyectos", forma: "capas", foto: M + "mesa-hero.webp",
    titulo: "Mesa de Proyectos",
    bajada: "Desde 2015, organizaciones de Ingeniero White y Profertil deciden juntas qué proyectos hacer para mejorar la localidad. Cada una tiene un voto, igual que la empresa.",
    bloques: [
      { tipo: "secuencia", id: "como-funciona", titulo: "Cómo funciona", variante: "pasos", items: [
        { t: "Proponer", p: "En los encuentros del año, cada organización trae sus ideas para la comunidad de Ingeniero White." },
        { t: "Conversar", p: "Las propuestas se evalúan entre todas, con diálogo abierto y respeto mutuo." },
        { t: "Votar", p: "Cada organización tiene un voto con el mismo valor que el de Profertil, que participa como una más." },
        { t: "Hacerlo realidad", p: "Con el presupuesto anual que aporta Profertil se buscan recursos y proveedores, y el proyecto se concreta en el año. En cada reunión se comparten los avances." }] },
      { tipo: "galeria", id: "fotos", titulo: "La Mesa en fotos",
        linea: "Encuentros, votaciones y obras terminadas: diez años de trabajo entre vecinas y vecinos.",
        items: [
          { f: M + "mesa-galeria-monumento.webp", pos: "50% 55%", tono: "#5d6774", alt: "El monumento de acceso a Ingeniero White, con su torre de letras y la silueta del puerto." },
          { f: M + "mesa-galeria-08.webp", pos: "50% 0%", tono: "#a07761", alt: "Cuatro integrantes de la Mesa abrazadas en un encuentro." },
          { f: M + "mesa-galeria-03.webp", tono: "#9c9e90", alt: "Juegos nuevos y una mesa de colores en una plaza de Ingeniero White." },
          { f: M + "mesa-galeria-10.webp", tono: "#68483b", alt: "Un salón lleno en el encuentro por los diez años de la Mesa." },
          { f: M + "mesa-galeria-04.webp", tono: "#7c858e", alt: "Vecinas y vecinos frente al cartel de una plaza puesta en valor." },
          { f: M + "mesa-galeria-13.webp", tono: "#9d8986", alt: "Integrantes de la Mesa trabajando juntas alrededor de una mesa." },
          { f: M + "mesa-galeria-11.webp", tono: "#868071", alt: "Subibajas recién pintados en una plaza." },
          { f: M + "mesa-galeria-09.webp", tono: "#7e6f69", alt: "Dos integrantes de la Mesa leen juntas una propuesta." },
          { f: M + "mesa-galeria-06.webp", tono: "#76765e", alt: "Un árbol recién plantado con su cartel de cuidado." }] },
      { tipo: "hitos", id: "hitos", titulo: "Diez años de proyectos", items: [
        { n: "2015", t: "Nace la Mesa", p: "Organizaciones sociales de Ingeniero White y Profertil arman un espacio de trabajo horizontal, con un presupuesto anual para proyectos de la comunidad.", f: M + "mesa-hito-2015-votacion.webp", tono: "#ad8a70" },
        { n: "2017", t: "El anfiteatro Tulio Angelozzi", p: "Se rehízo el piso del escenario, se construyeron gradas y se puso en valor todo el predio.", f: M + "mesa-hito-2017-anfiteatro.webp", tono: "#8a8f8c" },
        { n: "2024", t: "Muro verde", p: "Las iniciales de la localidad, hechas con plantas, en el predio del anfiteatro.", f: M + "mesa-hito-2024-muro-verde.webp", tono: "#899091" },
        { n: "2024", t: "Monumento de acceso", p: "La bienvenida a Ingeniero White, hecha junto con el Municipio, la UNS y la UTN. Se inauguró en el aniversario de la localidad.", f: M + "mesa-hito-2024-monumento.webp", tono: "#7b7b7a" },
        { n: "2025", t: "Plazas después de la inundación", p: "Tras la inundación del 7 de marzo, la Mesa puso en valor las plazas del barrio y plantó árboles nuevos.", f: M + "mesa-hito-2025-plazas.webp", tono: "#706c65" },
        { n: "2025", t: "Diez años juntos", p: "Más de 20 organizaciones pasaron por la Mesa. Lo celebramos con un encuentro para repasar lo hecho y seguir pensando proyectos.", f: M + "mesa-hito-2025-diez-anios.webp", tono: "#815847" }] },
      // Sin año: el cuaderno no los fecha. Van numerados.
      { tipo: "hitos", id: "mas-proyectos", titulo: "Más proyectos de la Mesa", items: [
        { t: "Carteles para visitantes", p: "Tres carteles con el mapa de la localidad y orientación turística.", f: M + "mesa-hito-carteles.webp", tono: "#899695" },
        { t: "Plazas para encontrarse", p: "Plazas puestas en valor para promover los encuentros y las actividades al aire libre.", f: M + "mesa-hito-plazas-encuentro.webp", tono: "#7c8894" },
        { t: "La identidad whitense", p: "Murales en la Escuela Técnica N° 1 y los mástiles de las banderas de las colectividades, acondicionados.", f: M + "mesa-hito-murales.webp", tono: "#7c728d" } ] },
    ],
    cierre: null,
  },
];
