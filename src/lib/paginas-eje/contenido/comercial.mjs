// Páginas del eje en la plantilla E. Ver ../contenido.mjs.
const F = "sala-de-prensa/fotos/";
const M = "pagina-eje-capas/media/";
// Las landings de campaña del sitio actual (AgroHub).
const PW = "https://www.profertil.com.ar/index.php/", HD = PW + "herramientas-de-diagnostico/";
const UR = F + "urea/", CA = F + "profertil-en-el-campo/", TN = F + "terminales-norte/", VI = F + "vida-para-tierra/", PL = F + "planta-ingeniero-white/";

// Una persona de contacto: nombre, celular tal como se publica, mail y una nota (a quién atiende). El enlace del teléfono
// sale del número: código de área sin el 0, con el 9 de los celulares y sin el 15.
const tel = (t) => { const [, a, n] = t.match(/\(0?(\d+)\)\s*15-(\d+)/); return "tel:+549" + a + n; };
const per = (t, cel, mail, nota) => ({ t, ...(cel ? { tel: cel, href: tel(cel) } : {}), ...(mail ? { mail } : {}), ...(nota ? { nota } : {}) });

// Las personas que se repiten entre zonas, con los datos publicados en la página de Atención regional del sitio actual.
const P = {
  bertran: per("Javier Bertrán", "(0341) 15-6249615", "jbertran@profertil.com.ar"),
  delgado: per("Paz Delgado", "(0341) 15-5090468", "pdelgado@profertil.com.ar"),
  nani: per("Maximiliano Nani", "(0236) 15-4556176", "mnani@profertil.com.ar"),
  tacchetti: per("Sebastián Tacchetti", "(0291) 15-6448763", "stacchetti@profertil.com.ar"),
  cuneo: per("Florencia Cúneo", "(0351) 15-2843415", "fcuneo@profertil.com.ar"),
  ozu: per("Sebastián Ozu", "(0387) 15-5096059", "sozu@profertil.com.ar"),
  carral: per("Sebastián Carral", "(0291) 15-4193229", "scarral@profertil.com.ar"),
  falcone: per("Rodrigo Falcone", "(0341) 15-5017089", "rfalcone@profertil.com.ar"),
  radavero: per("Leandro Radavero", "(0291) 15-6461780", "lradavero@profertil.com.ar"),
  wenz: per("Jessica Wenz", "(0291) 15-4261336", "jwenz@profertil.com.ar"),
  perez: per("Luisina Perez Medina", "(0291) 15-5054969", "lperez@profertil.com.ar"),
  platz: per("Micaela Platz", "(0291) 15-4370974", "mplatz@profertil.com.ar"),
  koenig: per("Julieta Koenig", "(0291) 15-5131532", "jkoenig@profertil.com.ar"),
  beistegui: per("Agustín De Beistegui", "(0291) 15-4068740", "adebeistegui@profertil.com.ar"),
  morresi: per("Micaela Morresi", "(0291) 15-5113847", "mmorresi@profertil.com.ar"),
  zamora: per("Gustavo Zamora", "(351) 15-2737584", "gzamora@profertil.com.ar"),
  moriones: per("Federico Moriones", "(0291) 15-5115359", "fmoriones@profertil.com.ar"),
};
// Una zona: número, nombre y quién atiende cada tema, en el orden de la bajada de la página.
const zona = (n, t, ventas, admin, creditos, tecnica) => ({ numero: n, n: "Zona " + n, t, temas: [
  { t: "Ventas", personas: ventas }, { t: "Administración minorista", personas: admin },
  { t: "Créditos", personas: creditos }, { t: "Atención técnica", personas: tecnica }] });

export const PAGINAS_COMERCIAL = [
  {
    id: "servicios", eje: "comercial", nombre: "Servicios", forma: "hoja", foto: TN + "02.webp",
    titulo: "Servicios",
    bajada: "Mezclas a medida, despachos a granel y embolsado, de acuerdo con las necesidades de cada cliente.",
    bloques: [
      { tipo: "pila", id: "servicios", titulo: "Los tres servicios", items: [
        { t: "Mezclas a medida", p: "Realizamos mezclas físicas a pedido, de acuerdo con las necesidades de cada cliente. El mezclado asegura la exacta dosificación de cada componente y una granulometría pareja, evita la segregación y facilita la aplicación a campo.", f: UR + "03.webp", i: "balanza" }, // chequeo-interno:ok (texto del servicio)
        { t: "Despachos a granel", p: "Es la tendencia preponderante del mercado de fertilizantes. Da mayor agilidad en los despachos y menor costo operativo, y evita el uso de bolsas y la carga y descarga manual del camión.", f: TN + "03.webp", i: "camion-carga" },
        { t: "Embolsado", p: "Entregamos los productos en bolsas de 25 o 50 kg y en bolsones de 1 tonelada. La asignación de lotes de carga agiliza las operaciones de despacho y evita esperas prolongadas.", f: UR + "04.webp", i: "caja-entrega" }] },
    ],
    cierre: { frase: "¿Querés saber qué te conviene? Hablá con quien atiende tu zona.", boton: "Ver Atención regional" },
  },
  {
    id: "atencion-regional", eje: "comercial", nombre: "Atención regional", forma: "trigo", foto: VI + "10.webp",
    titulo: "Atención regional",
    bajada: "Elegí tu zona y encontrá los contactos de ventas, administración, créditos y atención técnica.",
    bloques: [
      { tipo: "fichas", id: "zonas", titulo: "Contactos por zona", variante: "zonas", items: [
        zona(1, "NEA", [P.bertran], [P.radavero, P.wenz], [P.koenig], [P.zamora]),
        zona(2, "Norte de Buenos Aires", [P.delgado], [P.wenz, P.perez], [P.beistegui], [P.zamora]),
        zona(3, "Oeste de Buenos Aires", [P.nani], [P.perez, P.radavero], [P.koenig], [P.moriones]),
        zona(4, "Sudeste de Buenos Aires", [P.tacchetti], [P.radavero, P.perez], [P.koenig], [P.moriones]),
        zona(5, "Oeste de Córdoba y San Luis", [P.cuneo], [P.platz, P.radavero], [P.beistegui], [P.zamora]),
        zona(6, "NOA y Cuyo", [P.ozu], [P.perez, P.platz], [P.morresi], [{ ...P.moriones, nota: "Cuyo" }, { ...P.zamora, nota: "NOA" }]),
        zona(7, "Centro de Buenos Aires", [P.carral], [P.wenz, P.platz], [P.morresi], [P.moriones]),
        zona(8, "Este de Córdoba y sur de Santa Fe", [P.falcone], [P.platz, P.wenz], [P.beistegui], [P.zamora])] },
      { tipo: "fichas", id: "otros-contactos", titulo: "Otros contactos", variante: "temas", items: [
        { t: "Administración mayorista", personas: [per("Diego Garcia Moralejo", null, "dgmoralejo@profertil.com.ar"), per("Berenice Rabbia", null, "bmrabbia@profertil.com.ar")] },
        { t: "Créditos y cobranzas para mayoristas e industrias", personas: [
          per("Agustín Pedro De Beistegui", null, "adebeistegui@profertil.com.ar", "Clientes mayoristas"),
          per("Julieta Koenig", null, "jkoenig@profertil.com.ar", "Clientes mayoristas"),
          per("Micaela Morresi", null, "mmorresi@profertil.com.ar", "Clientes industriales")] },
        { t: "Ventas industriales y comercio exterior", personas: [per("Federico Mazini", null, "fmazini@profertil.com.ar"), per("Maria Julia Schenkel", null, "mschenkel@profertil.com.ar"), per("Marianela Menna", null, "mmenna@profertil.com.ar")] },
        { t: "Canjes", personas: [per("Nicolas Gabriel Biscione", "(011) 15-40270255", "nbiscione@profertil.com.ar"), per("Albano Stortoni", "(0291) 15-4076491", "astortoni@profertil.com.ar", "Industriales")] },
        { t: "Consultas generales de granos", personas: [{ mail: "granos@profertil.com.ar" }] }] },
    ],
    cierre: null,
  },
  {
    id: "innovacion-y-desarrollo", eje: "comercial", nombre: "Innovación y desarrollo", forma: "lupa", foto: VI + "16.webp",
    titulo: "Innovación y desarrollo",
    bajada: "Compartimos los resultados de prácticas eficientes para reducir las pérdidas de nutrientes y cuidar la salud de los suelos.",
    bloques: [
      // Las 4R y los dos destinos van en un solo bloque azul: dos bloques azules seguidos no se apilan. Las cards que
      // llevan a algún lado traen e (una dirección de afuera) o r (una ruta del sitio).
      { tipo: "filas", id: "practicas", titulo: "Las 4R, la Red de Ensayos y la Biblioteca Virtual", variante: "enlaces", items: [
        { t: "Las 4R", p: "Acompañamos a los productores en las mejores prácticas de manejo de nuestros fertilizantes. Con las fuentes correctas, la dosis justa, el momento ideal y la forma adecuada, potenciamos el desarrollo de nuestros campos.", f: UR + "07.webp" },
        { t: "Red de Ensayos", p: "Evaluamos a campo la eficiencia de uso del nitrógeno, en ensayos propios y con instituciones técnicas. Hoy hay 86 publicados en Fauno, sobre diversos cultivos y en distintas zonas del país.", f: VI + "17.webp", e: "https://fauno.ai/ensayos/?company=Profertil" },
        { t: "Biblioteca Virtual", p: "Reúne más de 600 publicaciones sobre nutrición de los cultivos, eficiencia de uso de los nutrientes y cuidado de la salud del suelo, el agua y el aire. Podés leerlas online o descargarlas.", f: PL + "10.webp", r: "biblioteca/" }] },
    ],
    cierre: { frase: "¿Tenés una consulta técnica? Escribile al especialista que atiende tu zona.", boton: "Ver Atención regional" },
  },
  {
    id: "agrohub", eje: "comercial", nombre: "AgroHub", forma: "grafico", foto: VI + "09.webp",
    titulo: "AgroHub",
    bajada: "¿Buscás fertilizar tu cultivo en forma eficiente y cuidando el medioambiente? Estas son las campañas de la temporada.",
    bloques: [
      // Las campañas del menú AgroHub del sitio actual (diciembre de 2026), en la lista de a tres con foto (3 arriba y 2
      // abajo, en una pantalla). Llevan a su landing en el sitio actual: ninguna tiene página en el Lab todavía.
      { tipo: "lista", id: "campanas", titulo: "Campañas de esta temporada", variante: "fotos", items: [
        { t: "N en trigo", p: "Cinco pasos para lograr la correcta nutrición del trigo.", f: CA + "06.webp", e: HD + "por-que-es-importante-el-analisis-del-suelo-2/" },
        { t: "N en maíz", p: "Protegé el nitrógeno y mejorá la eficiencia nutricional de tu producción.", f: M + "agrohub-maiz.webp", e: HD + "destino-rendimiento-maiz/" },
        { t: "N en arroz", p: "N que llega. Rendimiento que se logra.", f: M + "agrohub-arroz.webp", e: PW + "cereales/arroz-cereales/landing-page-arroz/" },
        { t: "N en caña", p: "Todo el nitrógeno a tu cultivo de caña de azúcar.", f: M + "agrohub-cana.webp", e: HD + "landing-page-cana/" },
        { t: "N en limón", p: "Todo el nitrógeno a tus cultivos citrícolas.", f: M + "agrohub-limon.webp", e: HD + "landing-page-limon/" }] },
      // Las landings de campañas anteriores, de la más nueva a la más vieja (relevamiento del sitio, agosto de 2026). La
      // de 2024 hoy redirige a la de maíz: va sin enlace.
      { tipo: "lista", id: "anteriores", titulo: "Campañas anteriores", items: [
        { t: "Eficiencia de eNeTOTAL PLUS 2024", p: "Rinde, eficiencia y sostenibilidad." },
        { t: "Eficiencia de eNeTOTAL PLUS 2023", p: "Mayor eficiencia de N y cuidado del medioambiente.", e: HD + "eficiencia-de-enetotal-plus-2023/" },
        { t: "Eficiencia de eNeTOTAL PLUS 2022", p: "La dosis justa, de manera segura.", e: HD + "eficiencia-de-enetotal-plus-2022/" },
        { t: "Análisis de suelo 2022", p: "Antes de la siembra de trigo o cebada.", e: HD + "por-que-es-importante-el-analisis-del-suelo/" },
        { t: "eNeTOTAL PLUS en cítricos 2022", p: "Reduce los gases de efecto invernadero.", e: HD + "enetotal-plus-en-citricos/" },
        { t: "Proterra S 2022", p: "Doble liberación, inmediata y gradual.", e: HD + "trigo-soja-proterra-s/" }] },
    ],
    cierre: { frase: "¿Te interesa alguna? Hablá con quien atiende tu zona.", boton: "Ver Atención regional" },
  },
];
