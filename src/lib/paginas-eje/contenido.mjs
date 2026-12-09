// Contenido de las páginas internas de cada eje (plantilla A, el índice). Los textos salen del blueprint de contenido;
// las fotos, de la Sala de prensa (rutas desde /profertil/). Cada página lleva su eje (color y menú), su Forma (la ventana
// del encabezado) y sus bloques en orden. Los tipos de bloque los arma src/paginas/pagina-eje/Plantilla.astro.
import { PROVEEDORES } from "../datos.mjs";

const F = "sala-de-prensa/fotos/";
// Retratos del Equipo de Dirección: provisorios, generados con IA, todos con el mismo fondo de estudio. No son las personas
// reales: se reemplazan por los retratos del equipo cuando lleguen (mismo encuadre y mismo fondo). Los usa la plantilla E.
const RE = "pagina-eje-capas/media/retrato-";
const PL = F + "planta-ingeniero-white/", UR = F + "urea/", CA = F + "profertil-en-el-campo/", BA = F + "oficinas-de-buenos-aires/", VI = F + "vida-para-tierra/";

// Color de cada eje: la primera tiñe el encabezado, los títulos y los botones; la segunda, los acentos.
export const COLORES = {
  empresa: ["var(--azul)", "var(--celeste)", "#003DA5"],
  sostenibilidad: ["var(--verde)", "var(--verde-claro)", "#2D8035"],
};

const conducta = PROVEEDORES.find((d) => d.id === "proveedores-codigo-de-conducta-etica");

export const PAGINAS_EJE = [
  {
    id: "produccion", eje: "empresa", nombre: "Producción", forma: "industria", foto: PL + "14.webp",
    titulo: "Producción",
    bajada: "En Ingeniero White transformamos gas natural, agua y aire en nutrientes para la tierra, las 24 horas, los 365 días del año.",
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
        { t: "Código de Conducta Ética", p: "Define cómo actuamos en el trabajo, con terceros y con el medioambiente. Alcanza a empleados, pasantes, directores, proveedores y contratistas." },
        { t: "Conflicto de interés", p: "Evita que un interés personal interfiera con los de Profertil. Limita los regalos y pide informar cargos, vínculos e inversiones relacionadas." },
        { t: "Diversidad e inclusión", p: "Asegura el mismo trato a todas las personas y define los comportamientos que esperamos de los líderes y del equipo." },
        { t: "Terceros", p: "Extiende nuestros principios a contratistas, proveedores, intermediarios, consultores y socios de negocios." },
        { t: "Derechos humanos", p: "Promueve su respeto en todas nuestras operaciones y relaciones, con base en estándares internacionales y en la ley argentina." },
        { t: "Prevención de fraude y corrupción", p: "No toleramos sobornos ni fraudes. Los prevenimos con capacitaciones, evaluación de riesgos y auditorías internas." },
        { t: "Prevención de lavado de activos", p: "Permite identificar actividades sospechosas y conocer mejor a los clientes, proveedores y entidades con los que operamos." }] },
      { tipo: "docs", id: "documentos", titulo: "Documentos", items: [
        { t: "Código de Conducta Ética" },
        { t: "Código de Conducta Ética para Terceros", u: conducta?.u },
        { t: "Declaración de adhesión al Código para Terceros" },
        { t: "Política de Integridad para Terceros" },
        { t: "Declaración de conflicto de interés para terceros" },
        { t: "Política de Propiedad y Responsabilidad" },
        { t: "Política de Derechos Humanos" }] },
    ],
    cierre: null,
  },
  {
    id: "quienes-somos", eje: "empresa", nombre: "Quiénes somos", forma: "flor", foto: PL + "15.webp",
    titulo: "Quiénes somos",
    bajada: "Somos la principal empresa argentina dedicada a la producción y comercialización de fertilizantes, insumos clave para una agricultura más eficiente y sostenible.",
    nota: "Nos conforman Adecoagro (90%) y la Asociación de Cooperativas Argentinas, ACA (10%).",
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
      { tipo: "fichas", id: "direccion", titulo: "Equipo de Dirección", variante: "personas", items: [
        { t: "Ing. Marcos Sabelli", s: "Gerencia General", f: RE + "sabelli-provisorio.webp", provisoria: true },
        { t: "Cr. Federico Maquez", s: "Administración y Finanzas", f: RE + "maquez-provisorio.webp", provisoria: true },
        { t: "Dr. Ariel Diego Blázquez", s: "Asuntos Corporativos", f: RE + "blazquez-provisorio.webp", provisoria: true },
        { t: "Lic. Félix Alejandro Piñeyro", s: "Comercial", f: RE + "pineyro-provisorio.webp", provisoria: true },
        { t: "Bqco. Raúl Meder", s: "Medio Ambiente, Salud y Seguridad", f: RE + "meder-provisorio.webp", provisoria: true },
        { t: "Ing. Claudio Pajean", s: "Operaciones Industriales", f: RE + "pajean-provisorio.webp", provisoria: true },
        { t: "Cr. Martin Tomas", s: "Personas, Cultura y Tecnología", f: RE + "tomas-provisorio.webp", provisoria: true },
        { t: "Cr. Martín León", s: "Supply Chain", f: RE + "leon-provisorio.webp", provisoria: true }] },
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
      { tipo: "lista", id: "como-es", titulo: "Cómo es la visita", items: [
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

export const pagina = (id) => PAGINAS_EJE.find((p) => p.id === id);
