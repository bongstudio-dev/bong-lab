// Las plantillas anteriores a la E (pagina-eje, -fila, -modular, -terra) no tienen la variante "mapa" de las fichas:
// ahí se muestra como la lista de lugares, con los mismos datos.
export const sinMapa = (p) => ({ ...p, bloques: p.bloques.map((b) => (b.tipo === "fichas" && b.variante === "mapa" ? { ...b, variante: "lugares" } : b)) });
