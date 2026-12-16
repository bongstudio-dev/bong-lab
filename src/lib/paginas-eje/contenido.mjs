// Contenido de las páginas internas de cada eje (plantilla A, el índice). Los textos salen del blueprint de contenido;
// las fotos, de la Sala de prensa (rutas desde /profertil/). Cada página lleva su eje (color y menú), su Forma (la ventana
// del encabezado) y sus bloques en orden. Los tipos de bloque los arma src/paginas/pagina-eje/Plantilla.astro.
import { PROVEEDORES } from "../datos.mjs";
// Las páginas de cada eje que se arman con la plantilla E viven en su propio archivo (contenido/<eje>.mjs).
import { PAGINAS_COMERCIAL } from "./contenido/comercial.mjs";
import { PAGINAS_SOSTENIBILIDAD } from "./contenido/sostenibilidad.mjs";
import { PAGINAS_EMPLEO } from "./contenido/empleo.mjs";
import { PAGINAS_CONTACTO } from "./contenido/contacto.mjs";

const F = "sala-de-prensa/fotos/";
// Retratos del Equipo de Dirección: provisorios, generados con IA, todos con el mismo fondo de estudio. No son las personas
// reales: se reemplazan por los retratos del equipo cuando lleguen (mismo encuadre y mismo fondo). Los usa la plantilla E.
const RE = "pagina-eje-capas/media/retrato-";
const PL = F + "planta-ingeniero-white/", UR = F + "urea/", CA = F + "profertil-en-el-campo/", BA = F + "oficinas-de-buenos-aires/", VI = F + "vida-para-tierra/", TN = F + "terminales-norte/";
// El Equipo de Dirección se ordena solo por apellido, sin contar el título (criterio en src/lib/orden-apellido.mjs).
import { ordenarPorApellido } from "../orden-apellido.mjs";

// Color de cada eje: la primera tiñe el encabezado, los títulos y los botones; la segunda, los acentos.
export const COLORES = {
  empresa: ["var(--azul)", "var(--celeste)", "#003DA5"],
  sostenibilidad: ["var(--verde)", "var(--verde-claro)", "#2D8035"],
  comercial: ["var(--verde)", "var(--verde-claro)", "#2D8035"],
  "empleo-y-formacion": ["var(--naranja)", "var(--terra)", "#E57F19"],
  contacto: ["var(--azul)", "var(--celeste)", "#003DA5"],
};

const conducta = PROVEEDORES.find((d) => d.id === "proveedores-codigo-de-conducta-etica");
// Los PDF de Compliance, tal como están publicados en la página de Compliance del sitio actual.
const WP = "https://www.profertil.com.ar/wp-content/uploads/";

export const PAGINAS_EJE = [
  {
    id: "produccion", eje: "empresa", nombre: "Producción", forma: "industria", foto: PL + "14.webp",
    titulo: "Producción",
    bajada: "En Ingeniero White transformamos gas natural, agua y aire en nutrientes para la tierra, las 24hs, los 365 días del año.",
    bloques: [
      { tipo: "cifras", id: "numeros", titulo: "La planta en números", items: [
        { n: "1,32 M", t: "de toneladas de urea granulada al año" },
        { n: "790 mil", t: "toneladas de amoníaco al año" },
        { n: "150 mil", t: "toneladas de urea almacenadas en planta" }] },
      { tipo: "secuencia", id: "proceso", titulo: "Del gas natural a la urea", variante: "pasos", items: [
        { t: "Agua y gas", p: "Tratamos el agua y la convertimos en vapor. En los hornos, junto con el gas natural, se separa en hidrógeno y dióxido de carbono." },
        { t: "Amoníaco", p: "Combinamos el hidrógeno con el nitrógeno del aire y obtenemos amoníaco." },
        { t: "Urea líquida", p: "El amoníaco se une con el dióxido de carbono que separamos antes." },
        { t: "Urea granulada", p: "La concentramos y la granulamos. Queda lista para almacenar y despachar." }] },
      { tipo: "filas", id: "urea", titulo: "Para qué sirve y cómo es", items: [
        { t: "Para qué lo hacemos", p: "Cuando una planta crece, toma del suelo los nutrientes que necesita. Al fertilizar, la tierra se repone del esfuerzo de la producción anterior. Los cultivos bien nutridos resisten mejor las inclemencias del clima y producen alimentos de mayor calidad.", f: CA + "04.webp" },
        { t: "Cómo es nuestra urea", p: "Es nuestro producto insignia, con la mayor concentración de nitrógeno del mercado (46%). Sus gránulos uniformes y resistentes se adaptan a climas húmedos, evitan el apelmazamiento y permiten mezclas según las necesidades de cada cultivo.", f: UR + "02.webp" }] },
    ],
    cierre: { frase: "De la planta, el fertilizante sale hacia todas las zonas productivas. Mirá desde dónde distribuimos.", boton: "Ver ubicaciones" },
  },
  {
    id: "compliance", eje: "empresa", nombre: "Compliance", forma: "escudo", foto: BA + "01.webp",
    titulo: "Compliance",
    bajada: "Nuestro Programa de Integridad establece las pautas para trabajar con los más elevados estándares de conducta ética.",
    bloques: [
      { tipo: "fichas", id: "linea-etica", titulo: "Línea de Conducta Ética", variante: "contactos",
        linea: "Si ves algo que pueda ir en contra de nuestro Código, contalo. La línea es externa, anónima y confidencial, y no hay represalias para quien reporta de buena fe.",
        items: [
          { s: "Teléfono", t: "0-800-999-4636", href: "tel:08009994636", mas: { t: "0-800-122-7374", href: "tel:08001227374" } },
          { s: "Web", t: "www.resguarda.com/profertil", href: "https://www.resguarda.com/profertil", externo: true },
          { s: "Mail", t: "etica.profertil@resguarda.com", href: "mailto:etica.profertil@resguarda.com" }] },
      { tipo: "desplegables", id: "codigo", titulo: "Código y políticas", items: [
        { t: "Código de Conducta Ética", i: "codigo", p: "Define cómo actuamos en el trabajo, con terceros y con el medioambiente. Alcanza a empleados, pasantes, directores, proveedores y contratistas." },
        { t: "Conflicto de interés", i: "conflicto", p: "Evita que un interés personal interfiera con los de Profertil. Limita los regalos y pide informar cargos, vínculos e inversiones relacionadas." },
        { t: "Diversidad e inclusión", i: "diversidad", p: "Asegura el mismo trato a todas las personas y define los comportamientos que esperamos de los líderes y del equipo." },
        { t: "Terceros", i: "terceros", p: "Extiende nuestros principios a contratistas, proveedores, intermediarios, consultores y socios de negocios." },
        { t: "Derechos humanos", i: "derechos", p: "Promueve su respeto en todas nuestras operaciones y relaciones, con base en estándares internacionales y en la ley argentina." },
        { t: "Prevención de fraude y corrupción", i: "fraude", p: "No toleramos sobornos ni fraudes. Los prevenimos con capacitaciones, evaluación de riesgos y auditorías internas." },
        { t: "Prevención de lavado de activos", i: "lavado", p: "Permite identificar actividades sospechosas y conocer mejor a los clientes, proveedores y entidades con los que operamos." }] },
      { tipo: "docs", id: "documentos", titulo: "Documentos", items: [
        { t: "Código de Conducta Ética", u: WP + "2026/09/CODIGO-DE-CONDUCTA-ETICA-Junio-2023.pdf" },
        { t: "Código de Conducta Ética para Terceros", u: conducta?.u },
        { t: "Declaración de adhesión al Código para Terceros", u: WP + "2021/05/Declaracion-Adhesion-al-Codigo-de-Conducta-Etica-para-Terceros.pdf" },
        { t: "Política de Integridad para Terceros", u: WP + "2020/08/Politica-de-Integridad-para-terceros-de-Profertil.pdf" },
        { t: "Declaración de conflicto de interés para terceros", u: WP + "2020/08/Declaracion-Conflicto-de-Intereses-para-Terceros-Profertil.pdf" },
        { t: "Política de Propiedad y Responsabilidad", u: WP + "2023/04/Politica-de-Propiedad-y-Responsabilidad.pdf" },
        { t: "Política de Derechos Humanos", u: WP + "2026/09/Politicas-DDHH-2026-V2.pdf" }] },
    ],
    cierre: null,
  },
  {
    id: "ubicacion-y-logistica", eje: "empresa", nombre: "Ubicación y logística", forma: "capas", foto: TN + "01.webp",
    titulo: "Ubicación y logística",
    bajada: "Nuestra planta está en el puerto de Ingeniero White. Con cinco puntos de distribución llegamos a productores de todo el país.",
    bloques: [
      { tipo: "fichas", id: "donde-estamos", titulo: "Dónde estamos", variante: "mapa", items: [
        // geo: [latitud, longitud] del lugar; prov: su provincia (ISO 3166-2 sin AR-). Loma Paraguaya es un barrio
        // de Bahía Blanca cerca de Ingeniero White (confirmado): a esta escala cae sobre la planta, así que el ajuste la
        // corre lo justo para que los dos puntos queden pegados sin taparse.
        { t: "Bahía Blanca", s: "Planta productiva y centro de despacho", geo: [-38.79, -62.26], prov: "B", c: "150.000 t de urea y 20.000 t de amoníaco", d: "Puerto Ingeniero White, Zona Cangrejales (8103)", tel: "(0291) 459-8000", href: "tel:+542914598000" },
        { t: "San Nicolás", s: "Planta logística", geo: [-33.33, -60.21], prov: "B", c: "75.000 t de sólidos y 35.500 t de líquidos", d: "Subiza (ex Rivadavia) s/n y calle acceso PNA (2900)", tel: "(0336) 4477-000", href: "tel:+543364477000" },
        { t: "Puerto Gral. San Martín", s: "Planta logística", geo: [-32.72, -60.73], prov: "S", c: "200.000 t de sólidos", d: "Héroes de Malvinas 8608, Santa Fe", tel: "(0341) 429-2300", href: "tel:+543414292300" },
        { t: "Necochea", s: "Depósito", geo: [-38.57, -58.71], prov: "B", c: "70.000 t de sólidos", d: "Calle 582 N° 5010, Quequén (7631)" },
        { t: "Loma Paraguaya", s: "Depósito", geo: [-38.765, -62.285], prov: "B", ajuste: [-17, -14], c: "24.000 t de sólidos" },
        { t: "Martínez", s: "Oficinas administrativas", geo: [-34.50, -58.52], prov: "B", d: "Av. Fondo de la Legua 936, Martínez (B1640)" }] },
      { tipo: "lista", id: "accesos", titulo: "Si venís a cargar o a comprar", items: [
        { t: "Gestión de transportistas", p: "Para coordinar los retiros en nuestras plantas.", i: "camion", e: "https://logistica.profertil.com.ar/logistica/pages/login.php" },
        // Servicios y Atención regional: rutas tentativas, las páginas internas de Comercial que todavía no están armadas.
        { t: "Servicios", p: "Mezclas a medida, despacho a granel y embolsado.", i: "acuerdo", r: "comercial/servicios/" },
        { t: "Atención regional", p: "Encontrá a quién llamar según dónde producís.", i: "atencion", r: "comercial/atencion-regional/" }] },
    ],
    cierre: null,
  },
  {
    id: "personas-cultura-y-tecnologia", eje: "empresa", nombre: "Personas, Cultura y Tecnología", forma: "flor", foto: PL + "07.webp",
    titulo: "Personas, Cultura y Tecnología",
    bajada: "Nuestra gente es la que hace la diferencia. Queremos que cada persona potencie su talento y aporte lo mejor de sí.",
    bloques: [
      { tipo: "filas", id: "como-trabajamos", titulo: "Cómo trabajamos", items: [
        { t: "Cultura", p: "Todos los años medimos la satisfacción de nuestro equipo. A partir de esos resultados adoptamos medidas concretas en los puntos en los que encontramos oportunidades de mejora.", f: PL + "08.webp" },
        { t: "Desarrollo", p: "Priorizamos a los candidatos internos para cubrir vacantes, con oportunidades de desarrollo concretas. El indicador de movilidad interna, considerando contratistas, asciende al 61%.", f: PL + "11.webp" },
        { t: "Diversidad e inclusión", p: "Promovemos espacios seguros y diversos. Nuestro Manifiesto reúne diez compromisos, entre ellos brindar igualdad de oportunidades para todos, promover la equidad de género y rechazar cualquier tipo de discriminación, maltrato y acoso.", f: PL + "09.webp" },
        { t: "Salud y seguridad", p: "Buscamos un ambiente de trabajo seguro y saludable, con exámenes médicos, vacunación y talleres de RCP y primeros auxilios. Cada tarea en planta se analiza y autoriza con quienes la ejecutan y quienes la supervisan.", f: PL + "01.webp" }] },
      { tipo: "desplegables", id: "areas", titulo: "Cómo nos organizamos", items: [
        { t: "Administración y Finanzas", i: "finanzas", p: "Gestiona los recursos económicos y las finanzas." },
        { t: "Asuntos Corporativos", i: "corporativos", p: "Reúne a Compliance y a Relaciones Institucionales, que se ocupa de la comunidad, la comunicación y los asuntos públicos." },
        { t: "Comercial", i: "comercial", p: "Da a conocer los productos, atiende a los clientes y acompaña a los productores en el uso correcto de los nutrientes." },
        { t: "Medio Ambiente, Salud y Seguridad", i: "mass", p: "Cuida el ambiente, la salud y la seguridad en todas las actividades." },
        { t: "Operaciones Industriales", i: "operaciones", p: "Es el equipo más numeroso. Reúne a Producción, Mantenimiento, Técnica y Proyectos Especiales." },
        { t: "Personas, Cultura y Tecnología", i: "personas", p: "Trabaja en el desarrollo del equipo, las comunicaciones internas, las relaciones laborales y los sistemas." },
        { t: "Supply Chain", i: "supply", p: "Abastece a la planta de materias primas, bienes y servicios, y coordina la logística." }] },
    ],
    cierre: { frase: "¿Te gustaría trabajar acá? Mirá los beneficios, las becas, las pasantías y las búsquedas abiertas.", boton: "Ver Empleo y Formación" },
  },
  {
    id: "quienes-somos", eje: "empresa", nombre: "Quiénes somos", forma: "flor", foto: PL + "15.webp",
    titulo: "Quiénes somos",
    bajada: "Somos la principal empresa argentina dedicada a la producción y comercialización de fertilizantes, insumos clave para una agricultura más eficiente y sostenible.",
    nota: "Nos conforman Adecoagro (90%) y la Asociación de Cooperativas Argentinas, ACA (10%).",
    // Los logos de los accionistas, chicos debajo de la nota y enlazados a sus sitios (Apertura.astro).
    logos: [{ src: "pagina-eje-capas/media/logo-adecoagro.svg", alt: "Adecoagro", href: "https://www.adecoagro.com/" },
      { src: "pagina-eje-capas/media/logo-aca.svg", alt: "ACA, Asociación de Cooperativas Argentinas", href: "https://www.acacoop.com.ar/" }],
    bloques: [
      { tipo: "filas", id: "que-hacemos", titulo: "Qué hacemos y hacia dónde vamos", items: [
        { t: "Qué hacemos", p: "Nuestro propósito es nutrir la tierra de forma sostenible para generar más y mejores alimentos para el mundo.", f: PL + "17.webp" },
        { t: "Hacia dónde vamos", p: "Accionamos desde una mirada integral, que conecta la tierra con el futuro. Trabajamos por el futuro de nuestros suelos, de los alimentos, de nuestra energía y de nuestras comunidades.", f: VI + "13.webp" }] },
      // tipo e icono (de src/lib/iconos-historia): la cabecera de cada año en la variante ?linea de la plantilla E.
      { tipo: "secuencia", id: "historia", titulo: "25 años de historia", variante: "anios", items: [
        { n: "2001", tipo: "Inicio", icono: "planta-produccion", p: "Producimos urea granulada y abrimos las Visitas a Planta." },
        { n: "2012", tipo: "Terminal", icono: "terminales-puerto", p: "Inauguramos la Planta Puerto General San Martín, en Santa Fe." },
        { n: "2015", tipo: "Ampliación", icono: "fabrica", p: "Ponemos en marcha la ampliación de la planta." },
        { n: "2019", tipo: "Certificación", icono: "verificacion-seguridad", p: "Obtenemos la certificación internacional Protect & Sustain." },
        { n: "2026", tipo: "Aniversario", icono: "estrella-premio", p: "Cumplimos 25 años y renovamos nuestra identidad." }] },
      { tipo: "valores", id: "valores", titulo: "Nuestros valores", linea: "Estos valores guían nuestras acciones y definen quiénes somos como empresa.",
        items: ["Compromiso", "Profesionalismo", "Transparencia", "Seguridad", "Cercanía", "Sostenibilidad", "Innovación"] },
      { tipo: "fichas", id: "direccion", titulo: "Equipo de Dirección", variante: "personas", items: ordenarPorApellido([
        { t: "Nombre Apellido", s: "CEO", f: RE + "placeholder.svg", provisoria: true, fijo: true },
        { t: "Cr. Federico Maquez", s: "Administración y Finanzas", f: RE + "maquez.webp" },
        { t: "Dr. Ariel Diego Blázquez", s: "Asuntos Corporativos", f: RE + "blazquez.webp" },
        { t: "Lic. Félix Alejandro Piñeyro", s: "Comercial", f: RE + "pineyro.webp" },
        { t: "Bqco. Raúl Meder", s: "Medio Ambiente, Salud y Seguridad", f: RE + "meder.webp" },
        { t: "Ing. Claudio Pajean", s: "Operaciones Industriales", f: RE + "pajean.webp" },
        { t: "Cr. Martin Tomas", s: "Personas, Cultura y Tecnología", f: RE + "tomas.webp" },
        { t: "Cr. Martín León", s: "Supply Chain", f: RE + "leon.webp" }]) },
    ],
    cierre: null,
  },
  {
    id: "visitas-a-planta", eje: "sostenibilidad", nombre: "Visitas a Planta", forma: "casco", foto: PL + "05.webp",
    titulo: "Visitas a Planta",
    bajada: "Nos gusta que nos visiten, que vean cómo trabajamos y que conozcan nuestras instalaciones, en forma presencial o virtual.",
    bloques: [
      { tipo: "filas", id: "recorrido", titulo: "El recorrido", items: [
        { t: "Qué vas a conocer", p: "Recorremos el proceso productivo, el silo y el muelle, te contamos lo que hacemos y respondemos tus preguntas. Vivimos mejor cuando sabemos quién es nuestro vecino. Conocernos nos da tranquilidad y seguridad.", f: PL + "01.webp" }] },
      { tipo: "lista", id: "como-es", titulo: "Cómo es la visita", variante: "datos", items: [
        { t: "Presencial", p: "En Ingeniero White, de lunes a viernes a las 8.30.", i: "seguridad" },
        { t: "Virtual", p: "Por videoconferencia, en el horario que acordemos.", i: "atencion" },
        { t: "Duración", p: "Una hora y media, aproximadamente.", i: "horario" },
        { t: "Grupos", p: "Hasta 35 personas. Es gratis.", i: "escuela" }] },
      { tipo: "formulario", id: "turno", titulo: "Pedí tu turno", variante: "turno",
        linea: "Completá los datos de tu grupo y te contactamos para coordinar la fecha.",
        gracias: "¡Gracias! Te vamos a escribir para coordinar la visita." },
    ],
    cierre: null,
  },
];

// Las plantillas anteriores (A a D) se arman solo con las páginas que existían cuando se diseñaron: las nuevas usan
// bloques que solo tiene la plantilla E.
export const PAGINAS_ANTERIORES = [...PAGINAS_EJE];
PAGINAS_EJE.push(...PAGINAS_COMERCIAL, ...PAGINAS_SOSTENIBILIDAD, ...PAGINAS_EMPLEO, ...PAGINAS_CONTACTO);

export const pagina = (id) => PAGINAS_EJE.find((p) => p.id === id);
