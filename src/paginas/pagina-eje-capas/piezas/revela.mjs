// Revelado con scroll, variante Sube: arma el marcado de un texto. El texto entero va para lectores de pantalla y las
// palabras aparte, cada una con su orden en el texto (--i). El renglón de cada palabra (--l) lo mide el JS de la
// plantilla; el resto (cuándo y cómo sube) lo hace revela.css.
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Las palabras de una o dos letras (a, la, de, y) van pegadas a la siguiente con un espacio duro: nunca quedan solas al
// final de un renglón.
const NBSP = "\u00a0";
export function palabras(t) {
  const ws = String(t).trim().split(/\s+/), out = [];
  for (let i = 0; i < ws.length; i++) {
    let w = ws[i];
    const corta = (x) => x.replace(/[^\p{L}]/gu, "").length <= 2 && !/\d/.test(x);
    while (corta(w.split(NBSP).pop()) && i < ws.length - 1) w += NBSP + ws[++i];
    out.push(w);
  }
  return out;
}

// corte: la palabra después de la que el texto pasa de renglón en escritorio (ajuste a ojo de un texto puntual; en
// celular no corta). Va como un elemento aparte entre palabras, no como <br>, para que el revelado siga funcionando.
export function revela(t, corte) {
  let hecho = false;
  return '<span class="pf-oculto">' + esc(t) + '</span><span class="pq-rv__ws" aria-hidden="true">' +
    palabras(t).map((w, i) => {
      const pal = '<span class="pq-rv__w" style="--i: ' + i + '"><span class="pq-rv__p">' + esc(w) + "</span></span>";
      if (!hecho && corte && w.split(/\s/).pop() === corte) { hecho = true; return pal + '<span class="pq-rv__corte"></span>'; }
      return pal;
    }).join(" ") + "</span>";
}
