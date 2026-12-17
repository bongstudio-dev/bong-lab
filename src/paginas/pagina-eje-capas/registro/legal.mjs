// legal: un texto largo para leer de corrido (términos y condiciones, políticas), con el titular y la bajada fijos al costado.
import Legal from "../bloques/Legal.astro";
import legal from "../bloques/legal.css?raw";

export const BLOQUES_LEGAL = [{ tipo: "legal", componente: Legal, css: legal }];
