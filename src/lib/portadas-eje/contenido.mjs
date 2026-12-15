// Contenido de las portadas de eje que se arman con la plantilla (profertil/portada-eje/index.html).
// La de Sostenibilidad es la plantilla misma. Las fotos de cada una están en profertil/portada-eje/media/<id>/.
//
// par      color del eje: verde, azul o naranja.
// seccion  el id de la sección en el menú del sitio (componentes/menu-sitio.js).
// bajada   lo que va entre ** lleva la negrita.
// cifras   datos: número y descripción. El número cuenta desde cero con el scroll; con fijo, no (los años).
//          tipo: "palabras", opcional, para un eje sin cifras que digan algo: n es una palabra e i, el ícono que va arriba.
// fotos    opcional: "paginas", las filas como fotos a pantalla completa. Sin esto, foto y texto al lado.
// filas    forma: la Forma del sistema que va arriba del título (con fotos a pantalla completa).
//          foto: el nombre del archivo fila-<foto>.webp. foco: qué parte se conserva al recortar en
//          escritorio; el encuadre de celular está en scripts/portadas-fotos.py (CELULAR).
// clara    sección opcional sobre el marfil, entre las filas y el cierre: el componente Lista apilada. variante: "beneficios" (se leen de
//          a uno) o "enlaces" (accesos, siempre en color; en escritorio, a dos columnas). i es el ícono (src/lib/iconos-portadas). Un ítem con r o e es un link.
// cierre   columnas: forma, foto cierre-<foto>.webp y destino. r: ruta desde /profertil/; e: dirección externa, en otra
//          pestaña. Sin ninguna, la página todavía no tiene prototipo.
// Largos máximos, con espacios: nombre 30, título 40, bajada 140, títulos de sección 24 (clara 30), líneas 65, número 5, palabra 13,
// descripción 48, título de fila 38, párrafo 260, frase del cierre 130, título de columna 30.
export const PORTADAS = [
  {
    id: "empresa", seccion: "empresa", par: "azul", fotos: "paginas", nombre: "Empresa",
    titulo: "Hacemos crecer al campo argentino",
    bajada: "Somos la principal empresa argentina de fertilizantes. Damos vida a la tierra para que genere más y mejores **alimentos.**",
    cifras: { titulo: "Lo que producimos", linea: "La escala de una planta que trabaja todos los días del año.", datos: [
      { n: "1,3 M", d: "de toneladas de urea al año" },
      { n: "790", d: "mil toneladas de amoníaco al año" },
      { n: "5", d: "puntos de distribución en el país" },
      { n: "2001", d: "el año en que empezamos a producir", fijo: true },
    ] },
    secciones: { titulo: "Cómo trabajamos", linea: "Del gas natural al lote, con las mismas reglas para todos." },
    filas: [
      { foto: "produccion", forma: "industria", foco: "38% 50%", t: "Del gas natural a la urea", p: "En Ingeniero White transformamos gas natural, agua y aire en amoníaco, y después en urea granulada. Es un proceso continuo que seguimos desde la sala de control las 24 horas, todos los días del año." },
      { foto: "distribucion", forma: "ondas", foco: "60% 50%", t: "Cerca de cada zona productiva", p: "Almacenamos y despachamos desde Bahía Blanca, Necochea, San Nicolás y Puerto General San Martín. Así el fertilizante ya está cerca del lote cuando llega el momento de aplicarlo." },
      { foto: "equipo", forma: "casco", foco: "71% 50%", t: "Un equipo que se hace cargo", p: "Detrás de cada tonelada hay gente de operaciones, laboratorio, logística y administración. Compartimos una forma de trabajar que se apoya en el compromiso, el profesionalismo, la seguridad y la cercanía." },
      { foto: "integridad", forma: "escudo", foco: "45% 50%", t: "Reglas claras y a la vista", p: "El Programa de Integridad reúne el Código de Conducta Ética y las políticas que guían nuestras decisiones. Si ves algo que no corresponde, tenés una línea ética externa y anónima para contarlo." },
    ],
    cierre: { frase: "Detrás de cada grano hay una planta y mucha gente. Conocé quiénes somos, cómo producimos y hasta dónde llegamos.", columnas: [
      { forma: "trigo", foto: "quienes-somos", t: "Quiénes somos", r: "empresa/quienes-somos/", b: "Conocernos" },
      { forma: "industria", foto: "produccion", t: "Producción", r: "empresa/produccion/", b: "Ver cómo producimos" },
      { forma: "capas", foto: "logistica", t: "Ubicación y logística", r: "empresa/ubicacion-y-logistica/", b: "Ver dónde estamos" },
      { forma: "plantas", foto: "personas", t: "Personas, Cultura y Tecnología", r: "empresa/personas-cultura-y-tecnologia/", b: "Conocer al equipo" },
      { forma: "escudo", foto: "compliance", t: "Compliance", r: "empresa/compliance/", b: "Ver el programa" },
    ] },
  },
  {
    id: "comercial", seccion: "comercial", par: "verde", fotos: "paginas", nombre: "Comercial",
    titulo: "El nutriente justo para cada cultivo",
    bajada: "Fertilizantes para el agro y la industria, con un equipo que te acompaña a elegir qué aplicar, cuánto, cuándo **y cómo.**",
    cifras: { titulo: "Lo que tenés a mano", linea: "Productos, gente y conocimiento para decidir en cada lote.", datos: [
      { n: "29", d: "productos para el agro y la industria" },
      { n: "8", d: "zonas con atención regional" },
      { n: "627", d: "publicaciones técnicas en la Biblioteca Virtual" },
      { n: "86", d: "ensayos a campo para consultar online" },
    ] },
    secciones: { titulo: "Cómo te acompañamos", linea: "Antes de la siembra, durante el cultivo y en la próxima campaña." },
    filas: [
      { foto: "productos", forma: "urea", t: "Un producto para cada necesidad", p: "Nitrogenados, fosfatados, azufrados, potásicos y soluciones líquidas. Podés buscarlos por línea, por cultivo o por nutriente, y abrir la ficha de cada uno con su composición y su forma de uso." },
      { foto: "dosis", forma: "suelo", foco: "62% 50%", t: "La dosis que el lote necesita", p: "Trabajamos con el criterio de las 4R, que es elegir las fuentes correctas, la dosis justa, el momento ideal y la forma adecuada. Con esas cuatro decisiones bien tomadas, el cultivo aprovecha mejor cada nutriente." },
      { foto: "ensayos", forma: "grafico", foco: "85% 50%", t: "Ensayos para decidir con datos", p: "Medimos a campo cómo responden los cultivos y compartimos los resultados. En la Biblioteca Virtual están las publicaciones técnicas, abiertas para que las leas o las descargues." },
      { foto: "zona", forma: "trigo", t: "Alguien que conoce tu zona", p: "En cada región tenés con quién hablar de ventas, créditos, administración y consultas técnicas. Son personas que conocen los cultivos y los tiempos de tu lugar." },
    ],
    clara: { variante: "enlaces", ancla: "clientes", titulo: "Si ya sos cliente", linea: "Los accesos para tu gestión de todos los días.", items: [
      { i: "cuenta", t: "Portal de clientes", p: "Entrá a tu cuenta y seguí tus operaciones.", e: "https://profertilprd.cpp.cfapps.eu10.hana.ondemand.com/site/PortalClientes" },
      { i: "camion", t: "Gestión de transportistas", p: "Para coordinar los retiros en nuestras plantas.", e: "https://logistica.profertil.com.ar/logistica/pages/login.php" },
      { i: "atencion", t: "Atención regional", p: "Encontrá a quién llamar según dónde producís.", r: "comercial/atencion-regional/" },
    ] },
    cierre: { frase: "Cada campo pide algo distinto. Encontrá tu producto, el servicio que lo acompaña y lo que aprendimos ensayando.", columnas: [
      { forma: "urea", foto: "productos", t: "Productos", r: "productos/", b: "Ver el catálogo" },
      { forma: "hoja", foto: "servicios", t: "Servicios", r: "comercial/servicios/", b: "Ver los servicios" },
      { forma: "escudo", foto: "seguridad", t: "Hojas de seguridad", r: "hojas-de-seguridad/", b: "Ver las hojas" },
      { forma: "lupa", foto: "innovacion", t: "Innovación y desarrollo", r: "comercial/innovacion-y-desarrollo/" },
    ] },
  },
  {
    id: "empleo-y-formacion", seccion: "empleo", par: "naranja", fotos: "paginas", nombre: "Empleo y Formación",
    titulo: "Crecé haciendo crecer la tierra",
    bajada: "Trabajar en Profertil es aprender todos los días. Para muchos empieza antes, con una beca o con la primera **práctica.**",
    cifras: { titulo: "Por dónde se empieza", linea: "Los programas de formación y lo que suma ser parte del equipo.", datos: [
      { n: "30", d: "estudiantes en Educar para Transformar 2026" },
      { n: "11", d: "carreras en las pasantías de Experiencia UP" },
      { n: "20", d: "horas por semana, para seguir cursando" },
      { n: "9", d: "beneficios para quienes trabajan acá" },
    ] },
    secciones: { titulo: "Cómo crecemos juntos", linea: "De la escuela técnica al primer puesto, y todo lo que sigue." },
    filas: [
      { foto: "becas", forma: "hoja", foco: "75% 50%", t: "De la escuela técnica al trabajo", p: "Con Educar para Transformar acompañamos a estudiantes de la Escuela Técnica N.º 1 de Ingeniero White. Reciben una beca y comparten charlas y talleres con nuestra gente." },
      { foto: "pasantias", forma: "lupa", foco: "62% 50%", t: "Tu primera práctica profesional", p: "Experiencia UP suma estudiantes de la UNS y la UTN a nuestros equipos. Son pasantías de un año, de 20 horas semanales, para que aprendas el oficio sin dejar de cursar." },
      { foto: "movilidad", forma: "barras", foco: "85% 50%", t: "Lugar para moverte y crecer", p: "Cuando se abre una búsqueda, miramos primero hacia adentro. Muchas vacantes se cubren con personas del equipo que cambian de área o toman un desafío nuevo." },
      { foto: "clima", forma: "circulos", t: "Una vez por año, preguntamos", p: "Todos los años hacemos una encuesta de clima. Lo que el equipo cuenta ahí nos ayuda a ver qué funciona y qué tenemos que mejorar." },
    ],
    clara: { variante: "beneficios", ancla: "beneficios", titulo: "Lo que suma trabajar acá", linea: "Beneficios para tu tiempo, tu salud y tu familia.", items: [
      { i: "cumple", t: "Tu cumpleaños, libre", p: "Un día para festejarlo como quieras." },
      { i: "horario", t: "Horario flexible", p: "Margen para elegir a qué hora entrás y salís." },
      { i: "verano", t: "Horario de verano", p: "Más flexibilidad cuando los días son largos." },
      { i: "gimnasio", t: "Club y gimnasio", p: "Reintegro para que te muevas donde te guste." },
      { i: "escuela", t: "Ayuda escolar", p: "Un apoyo para el arranque de clases." },
      { i: "prestamo", t: "Préstamos al personal", p: "Para cuando necesitás una mano." },
      { i: "bebe", t: "Paternidad extendida", p: "Más días de licencia con el recién llegado." },
      { i: "regreso", t: "Regreso gradual", p: "Las madres vuelven al trabajo de a poco." },
      { i: "lactancia", t: "Lactancia extendida", p: "Más tiempo para acompañar esa etapa." },
    ] },
    cierre: { frase: "Hay lugar para empezar y para seguir creciendo. Mirá la beca, las pasantías y las búsquedas abiertas.", columnas: [
      { forma: "plantas", foto: "becas", t: "Educar para Transformar", r: "empleo-y-formacion/becas/#educar-para-transformar" },
      { forma: "lupa", foto: "pasantias", t: "Experiencia UP", r: "empleo-y-formacion/becas/#experiencia-up" },
      { forma: "casco", foto: "empleo", t: "Portal de empleo", e: "https://profertil.hiringroom.com/jobs", b: "Ver búsquedas" },
    ] },
  },
  {
    id: "finanzas", seccion: "finanzas", par: "azul", nombre: "Finanzas",
    titulo: "Cuentas claras para seguir creciendo",
    bajada: "Publicamos los balances, los documentos de la sociedad y cada emisión de deuda. Todo en un solo lugar y **a la vista.**",
    cifras: { titulo: "Lo que informamos", linea: "Información publicada para que cualquiera la pueda consultar.", datos: [
      { n: "30", d: "balances publicados desde 2016" },
      { n: "70 M", d: "de dólares en la Clase III, de mayo de 2026" },
      { n: "33", d: "documentos sobre nuestros títulos de deuda" },
      { n: "2021", d: "el año de nuestra primera emisión", fijo: true },
    ] },
    secciones: { titulo: "Cómo lo hacemos", linea: "Tres maneras de mostrar cómo está la compañía." },
    filas: [
      { foto: "balances", t: "Balances al alcance de todos", p: "Publicamos los estados financieros trimestrales y los de cierre de ejercicio. Podés leerlos online, compararlos con los anteriores y descargar los que necesites." },
      { foto: "gobierno", t: "Una sociedad con reglas escritas", p: "El estatuto y los documentos de la sociedad muestran cómo nos organizamos y cómo tomamos las decisiones. Están publicados en Gobierno societario." },
      { foto: "deuda", t: "Cada emisión, documentada", p: "En mayo de 2026 emitimos la Clase III de obligaciones negociables por 70 millones de dólares, con una demanda de 99,5 millones. Cada clase tiene publicados su suplemento, sus avisos y su calificación." },
    ],
    cierre: { frase: "Los números se entienden mejor con los documentos a mano. Entrá a los balances, al gobierno societario y a los títulos.", columnas: [
      { forma: "grafico", foto: "situacion", t: "Situación financiera", r: "inversores/#situacion-financiera" },
      { forma: "escudo", foto: "gobierno", t: "Gobierno societario", r: "inversores/#gobierno-societario" },
      { forma: "barras", foto: "deuda", t: "Títulos de deuda", r: "inversores/#titulos-de-deuda" },
      { forma: "capas", foto: "memoria", t: "Memoria y balances" },
    ] },
  },
  {
    id: "proveedores", seccion: "proveedores", par: "naranja", nombre: "Proveedores",
    titulo: "Trabajemos juntos desde el primer día",
    bajada: "Registrarte, cotizar, presentar la documentación y seguir tus pagos. Todo para trabajar con nosotros **está acá.**",
    cifras: { tipo: "palabras", titulo: "Lo que nos importa", linea: "Así trabajamos con proveedores y contratistas.", datos: [
      { i: "seguridad", n: "Seguridad", d: "Cuidamos a todos los que participan del trabajo." },
      { i: "acuerdo", n: "Respeto", d: "Trato cordial e información clara, a tiempo." },
      { i: "balanza", n: "Transparencia", d: "Competencia justa y honesta entre proveedores." },
      { i: "candado", n: "Confianza", d: "La información del trabajo queda entre nosotros." },
    ] },
    secciones: { titulo: "Cómo se empieza", linea: "Del alta al ingreso a planta, en cuatro pasos." },
    filas: [
      { foto: "alta", t: "Completás tu alta", p: "Descargás la planilla de información, la completás con los datos de tu empresa y se la mandás a Compras. Con eso empezamos a conocernos." },
      { foto: "condiciones", t: "Conocés las condiciones", p: "Antes de empezar te pedimos que leas tres documentos. Son el código de conducta para terceros, las condiciones generales de compras y los lineamientos de seguridad de la información." },
      { foto: "ariba", t: "Cotizás en Ariba", p: "Las licitaciones pasan por Ariba. Ahí recibís la invitación, presentás tu propuesta y seguís cada etapa desde la misma plataforma." },
      { foto: "ingreso", t: "Entrás a planta con todo en regla", p: "La documentación de tu personal y de tu empresa se carga en Certronic. Con los papeles al día, el ingreso es más ágil y más seguro para todos." },
    ],
    clara: { variante: "enlaces", titulo: "Si ya trabajamos juntos", linea: "Los portales para tu gestión de todos los días.", items: [
      { i: "documentos", t: "Certronic", p: "La documentación de tu personal y de tu empresa.", e: "https://certronic.io/portal/pages/login.php" },
      { i: "pagos", t: "Checkpagos", p: "El estado de tus facturas y tus pagos.", e: "https://checkpagos.com/" },
      { i: "camion", t: "Gestión de transportistas", p: "Turnos y documentación para el transporte.", e: "https://logistica.profertil.com.ar/logistica/pages/login.php" },
    ] },
    cierre: { frase: "El primer paso es corto. Registrate como proveedor, entrá a las licitaciones y descargá nuestras constancias impositivas.", columnas: [
      { forma: "casco", foto: "alta", t: "Quiero ser proveedor", r: "proveedores/#quiero-ser-proveedor" },
      { forma: "lupa", foto: "ariba", t: "Licitaciones Ariba", r: "proveedores/#licitaciones-ariba" },
      { forma: "capas", foto: "legajo", t: "Legajo impositivo", r: "proveedores/#legajo-impositivo" },
    ] },
  },
];
