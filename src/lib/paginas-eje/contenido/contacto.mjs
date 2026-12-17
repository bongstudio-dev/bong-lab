// Páginas del eje en la plantilla E. Ver ../contenido.mjs.
const PL = "sala-de-prensa/fotos/planta-ingeniero-white/";

export const PAGINAS_CONTACTO = [
  {
    id: "contacto-directo", eje: "contacto", nombre: "Contacto directo", forma: "flor", foto: PL + "04.webp",
    titulo: "Contacto directo",
    bajada: "Queremos escucharte. Si tenés una consulta, sugerencia, comentario o reclamo, podés dejarlo acá.",
    bloques: [
      { tipo: "secuencia", id: "tu-mensaje", titulo: "Qué pasa con tu mensaje", variante: "pasos", items: [
        { t: "Lo leemos", p: "Toda la información que compartas será leída por nuestro equipo." },
        { t: "Lo registramos", p: "Queda registrada de forma segura." },
        { t: "Te contactamos", p: "En caso de corresponder, vamos a contactarte para dar una respuesta o hacer seguimiento." }] },
      { tipo: "formulario", id: "escribinos", titulo: "Escribinos", variante: "contacto",
        linea: "Creemos en el diálogo como parte esencial del vínculo con la comunidad.",
        gracias: "¡Gracias por tomarte el tiempo de escribirnos! Ya recibimos tu mensaje." },
    ],
    cierre: { frase: "Para reportar una falta ética tenés una línea externa, anónima y confidencial.", boton: "Ver Compliance", r: "empresa/compliance/" },
  },
  {
    // Página sin hero (banner): el formulario abre la página con su titular. La línea es un texto sugerido: la confirma Profertil.
    id: "solicitar-interferencias", eje: "contacto", nombre: "Solicitar interferencias", forma: "casco", foto: PL + "03.webp",
    titulo: "Solicitar interferencias",
    bajada: "Si vas a hacer una obra o una excavación cerca de nuestras instalaciones, pedinos las interferencias antes de empezar.",
    bloques: [
      { tipo: "formulario", id: "solicitud", titulo: "Solicitar interferencias", h1: true, variante: "interferencias",
        linea: "Si vas a hacer una obra o una excavación cerca de nuestras instalaciones, pedinos las interferencias antes de empezar. Contanos qué vas a hacer y dónde, y te respondemos con lo que hay en la zona.",
        gracias: "Recibimos tu solicitud. Te vamos a contactar." },
    ],
    cierre: null,
  },
];
