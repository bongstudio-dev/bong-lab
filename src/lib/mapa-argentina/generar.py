# Genera mapa.mjs: el contorno de las provincias argentinas del centro y el norte, para el bloque fichas/mapa.
#
# Fuente: Natural Earth, "Admin 1 - States, Provinces" a 1:10m (dominio público, no pide atribución):
#   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson
#
# Uso:  python3 src/lib/mapa-argentina/generar.py <ruta al .geojson>
#
# Proyección equirectangular con el ancho corregido por el coseno de la latitud media (a esta escala no se nota la
# diferencia con Mercator y la cuenta es una línea, la misma que usa mapa.mjs para ubicar los lugares). El recorte es
# el del mapa del sitio actual: del norte del país hasta el sur de Río Negro. Las provincias que quedan enteras abajo
# del recorte no se dibujan; las que lo cruzan se dibujan enteras y las corta el viewBox.
import json, math, sys, os

NORTE, SUR, OESTE, ESTE = -21.6, -41.4, -73.7, -53.5
LAT0 = math.radians((NORTE + SUR) / 2)
ANCHO = 1000.0
ESCALA = ANCHO / ((ESTE - OESTE) * math.cos(LAT0))
ALTO = (NORTE - SUR) * ESCALA
TOLERANCIA = 1.1   # en unidades del viewBox (Douglas-Peucker)
AREA_MIN = 30.0    # anillos más chicos que esto (islas) no se dibujan

def xy(lon, lat):
    return ((lon - OESTE) * math.cos(LAT0) * ESCALA, (NORTE - lat) * ESCALA)

def dp(pts, tol):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    largo = math.hypot(dx, dy) or 1e-9
    peor, k = 0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]
        d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / largo
        if d > peor: peor, k = d, i
    if peor <= tol: return [pts[0], pts[-1]]
    return dp(pts[:k + 1], tol)[:-1] + dp(pts[k:], tol)

def area(pts):
    return abs(sum(pts[i][0] * pts[i - 1][1] - pts[i - 1][0] * pts[i][1] for i in range(len(pts)))) / 2

def anillo(coords):
    pts = [xy(lon, lat) for lon, lat in coords]
    if area(pts) < AREA_MIN: return ""
    # Un anillo cerrado se parte en dos para que Douglas-Peucker tenga dos extremos distintos.
    mitad = len(pts) // 2
    s = dp(pts[:mitad + 1], TOLERANCIA)[:-1] + dp(pts[mitad:], TOLERANCIA)
    if len(s) < 4: return ""
    return "M" + "L".join("%.1f %.1f" % p for p in s[:-1]) + "Z"

datos = json.load(open(sys.argv[1], encoding="utf-8"))
provincias = []
for f in datos["features"]:
    pr = f["properties"]
    if pr.get("adm0_a3") != "ARG": continue
    g = f["geometry"]
    polis = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    if max(lat for poli in polis for lon, lat in poli[0]) < SUR: continue
    d = "".join(anillo(poli[0]) for poli in polis)
    if d: provincias.append({"id": pr["iso_3166_2"].replace("AR-", ""), "nombre": pr["name"], "d": d})
provincias.sort(key=lambda p: p["id"])

salida = os.path.join(os.path.dirname(os.path.abspath(__file__)), "mapa.mjs")
with open(salida, "w", encoding="utf-8") as o:
    o.write("// Generado por generar.py desde Natural Earth (dominio público). No editar a mano.\n")
    o.write("// Provincias del centro y el norte de Argentina; id = código ISO 3166-2 sin el AR- (B Buenos Aires, S Santa Fe...).\n")
    o.write("export const ANCHO = %.1f;\nexport const ALTO = %.1f;\n" % (ANCHO, ALTO))
    o.write("// Un lugar [latitud, longitud] en las coordenadas del viewBox.\n")
    o.write("export const punto = ([lat, lon]) => [(lon - (%r)) * %r, (%r - lat) * %r];\n" % (OESTE, math.cos(LAT0) * ESCALA, NORTE, ESCALA))
    o.write("export const PROVINCIAS = " + json.dumps(provincias, ensure_ascii=False, indent=0) + ";\n")
print(len(provincias), "provincias,", os.path.getsize(salida) // 1024, "KB,", "viewBox 0 0 %.0f %.0f" % (ANCHO, ALTO))
