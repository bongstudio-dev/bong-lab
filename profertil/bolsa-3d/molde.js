// Adaptación web de 50 kg. De izquierda a derecha en la textura:
// frente, fuelle derecho y fuelle izquierdo. El dorso usa otra imagen.
// Ver los cuatro tramos UV en fuente/bolsa.py.
export const FRENTE = 1536, FUELLE = 640, ALTO = 3200;
export const ANCHO = FRENTE + 2 * FUELLE;

// El fuelle se pliega en V bajo el sello. Atenuar la luz hacia el fondo
// del pliegue en el visor y en la ficha, sin tocar los UV de impresión.
export function sombrearFuelles(geometria, THREE) {
  const uv = geometria.getAttribute("uv");
  const colores = new Float32Array(uv.count * 3).fill(1);
  for (let i = 0; i < uv.count; i++) {
    const u = (uv.getX(i) * ANCHO - FRENTE) / FUELLE;
    if (u <= 0) continue;
    const centro = 1 - Math.abs(2 * (u % 1) - 1);
    const sombra = Math.min(1, Math.max(0, (0.39 - uv.getY(i)) / 0.13));
    const luz = 1 - 0.96 * sombra * Math.pow(centro, 0.32);
    colores.fill(luz, i * 3, i * 3 + 3);
  }
  geometria.setAttribute("color", new THREE.BufferAttribute(colores, 3));
}
