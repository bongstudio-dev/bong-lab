// sitemap: el mapa del sitio en columnas, como la vista Sitemap del mapa de arquitectura: el inicio arriba, las
// secciones en columnas unidas por líneas y sus páginas debajo; aparte, lo que no está en el menú.
import Sitemap from "../bloques/Sitemap.astro";
import sitemap from "../bloques/sitemap.css?raw";

export const BLOQUES_SITEMAP = [{ tipo: "sitemap", componente: Sitemap, css: sitemap }];
