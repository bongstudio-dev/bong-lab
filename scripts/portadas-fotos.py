"""Recortes de las fotos de las portadas de eje. Uso: python3 scripts/portadas-fotos.py <carpeta de originales> [eje]

Deja en profertil/portada-eje/media/<eje>/ las medidas que usa la plantilla:
  hero 4:3 (y chica), cifras vertical 7:10 (y chica, y la copia desenfocada para las tarjetas de vidrio),
  fila-* 3:2 y cierre-* con la proporción de su Forma más el 24% que recorre la foto adentro.
chica es opcional: otro encuadre de la foto del hero para celular, donde se ve solo el centro.
Cada recorte es (foto, centro x, centro y, zoom): el centro en fracción de la foto, y zoom 1 es el recorte más grande que entra.
"S7" es PROFERTIL-7.jpg de la sesión 2025; "P33", "C128" y "H94", el número de archivo en Planta Profertil Junio 2026,
Campo Pergamino y Huerta Profertil; "E..." el archivo de Educar para Transformar; el resto, sala-de-prensa/fotos/.
Cada foto va una sola vez entre todas las portadas: si se repite, el script se frena.
"""
import glob, os, subprocess, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.expanduser(sys.argv[1])
PRENSA = os.path.join(RAIZ, "profertil/sala-de-prensa/fotos")
SES = os.path.join(ORIG, "Actualizacion sistema de Marca/Recursos/Sesión Profertil Junio 2025/PROFERTIL-%s.jpg")
BIB = {"P": "Planta Profertil Junio 2026/planta", "C": "Campo Pergamino/campo", "H": "Huerta Profertil/huerta"}
EPT = os.path.join(ORIG, "Sist. Editorial Profertil/Fotos/02. Educar para Transformar/Primera seleccion Fotos Educar Para Transformar")
AR = dict(barras=.92, c=1.24, capas=.78, casco=1.14, escudo=.86, estrella=1, flor=.96, grafico=1, hoja=1.02, industria=1.05, lupa=1.15, plantas=.92, sol=.99, trigo=.90, urea=.86)
PL, TN, CA, BA, VI = "planta-ingeniero-white/", "terminales-norte/", "profertil-en-el-campo/", "oficinas-de-buenos-aires/", "vida-para-tierra/"
E14 = "EBienvenida Educar Para Transformar E.E.S.T. N°1 - Abril 2026 (56).jpg"; E62 = "EIMG_6382.jpg"

FOTOS = {
  "empresa": dict(hero=("P32", .5, .5, 1), cifras=("S181", .5, .5, 1),
    filas=dict(produccion=("S194", .5, .5, 1), distribucion=("P78", .5, .5, 1), equipo=(PL+"15", .55, .5, 1), integridad=("S79", .5, .5, 1)),
    cierre={"quienes-somos": ("trigo", VI+"01", .42, .5, 1), "produccion": ("industria", "P89", .5, .5, 1.1), "logistica": ("capas", TN+"01", .42, .5, 1.1),
            "personas": ("flor", "S104", .72, .42, 1.15), "compliance": ("escudo", "S22", .66, .5, 1)}),
  "comercial": dict(hero=(CA+"04", .5, .5, 1), cifras=(VI+"03", .5, .5, 1),
    filas=dict(productos=("S174", .5, .5, 1), dosis=("H94", .5, .5, 1), ensayos=("C128", .5, .5, 1), zona=(VI+"11", .5, .5, 1)),
    cierre={"productos": ("urea", "S180", .5, .5, 1), "servicios": ("hoja", VI+"20", .6, .5, 1), "seguridad": ("escudo", "S142", .75, .45, 1), "innovacion": ("lupa", "S161", .7, .4, 1.3)}),
  "empleo-y-formacion": dict(hero=("S68", .44, .5, 1), chica=("S68", .57, .5, 1), cifras=("S158", .5, .5, 1),
    filas=dict(becas=(E14, .3, .42, 1.45), pasantias=("S146", .5, .5, 1), movilidad=("S118", .5, .5, 1), clima=("S83", .5, .5, 1)),
    cierre={"becas": ("plantas", E62, .48, .4, 1.1), "pasantias": ("lupa", "S155", .47, .42, 1), "empleo": ("casco", "S200", .5, .3, 1.4)}),
  "finanzas": dict(hero=("S54", .5, .5, 1), chica=("S54", .62, .5, 1.15), cifras=(BA+"01", .42, .5, 1),
    filas=dict(balances=("S26", .5, .5, 1), gobierno=("S58", .5, .5, 1), deuda=("S45", .5, .5, 1)),
    cierre={"situacion": ("grafico", "S24", .45, .5, 1.1), "gobierno": ("escudo", "S87", .5, .5, 1.1), "deuda": ("barras", "S42", .8, .4, 1), "memoria": ("capas", "S64", .5, .4, 1.1)}),
  "proveedores": dict(hero=("P21", .5, .5, 1), cifras=("P84", .42, .5, 1),
    filas=dict(alta=("S136", .5, .5, 1), condiciones=("S115", .5, .5, 1), ariba=("S60", .5, .5, 1), ingreso=("S203", .5, .5, 1)),
    cierre={"alta": ("casco", PL+"16", .55, .4, 1.1), "ariba": ("lupa", "S99", .35, .5, 1), "legajo": ("capas", "S126", .7, .42, 1.1)}),
}
# Sostenibilidad es la plantilla: sus fotos viven sueltas en media/. Acá solo los recortes del cierre que salen de la biblioteca.
SUELTAS = {"cierre-certificaciones": ("industria", "S150", .7, .45, 1.1), "cierre-comunidad": ("plantas", "H38", .45, .5, 1.1), "cierre-reporte": ("lupa", "C28", .5, .45, 1.2)}

usadas = [s[0] for d in FOTOS.values() for s in (d["hero"], d["cifras"], *d["filas"].values(), *(c[1:] for c in d["cierre"].values()))] + [s[1] for s in SUELTAS.values()]
repetidas = {f for f in usadas if usadas.count(f) > 1}
if repetidas: sys.exit(f"Fotos repetidas entre portadas: {', '.join(sorted(repetidas))}")

PANTALLA = ("empresa", "comercial", "empleo-y-formacion")   # las que llevan las filas como fotos a pantalla completa
# En celular, una copia vertical: pesa la quinta parte y el teléfono la mueve sin esfuerzo. El número es el foco horizontal
# de la foto en contenido.mjs (50 si no tiene).
FOCO = dict(produccion=38, distribucion=60, integridad=45, equipo=71, dosis=62, ensayos=85, movilidad=85, becas=75, pasantias=62)

def origen(f):
    if f[0] == "S" and f[1:].isdigit(): return SES % f[1:]
    if f[0] in BIB and f[1:].isdigit(): return glob.glob(os.path.join(ORIG, "Actualizacion sistema de Marca/Recursos", f"{BIB[f[0]]}-{int(f[1:]):03d}-*.jpg"))[0]
    return os.path.join(EPT, f[1:]) if f[0] == "E" else os.path.join(PRENSA, f + ".webp")

def medida(f):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "default=nw=1", f], capture_output=True, text=True).stdout
    d = dict(l.split("=") for l in o.split()); w, h = int(d["width"]), int(d["height"])
    return (h, w) if abs(int(d.get("rotation", 0))) == 90 else (w, h)

def recorte(dest, spec, prop, ancho, extra="", calidad=80):
    foto, cx, cy, zoom = spec; f = origen(foto); W, H = medida(f)
    w = min(W, H * prop) / zoom; h = w / prop
    x = min(max(cx * W - w / 2, 0), W - w); y = min(max(cy * H - h / 2, 0), H - h); ancho = min(ancho, round(w)) if not extra else ancho
    vf = f"crop={int(w)}:{int(h)}:{int(x)}:{int(y)},scale={ancho}:{round(ancho / prop)}:flags=lanczos{extra}"
    png = dest + ".png"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f, "-frames:v", "1", "-vf", vf, png], check=True)
    subprocess.run(["cwebp", "-quiet", "-metadata", "none", "-q", str(calidad), png, "-o", dest + ".webp"], check=True); os.remove(png)

for eje, d in FOTOS.items():
    if len(sys.argv) > 2 and eje not in sys.argv[2:]: continue
    m = os.path.join(RAIZ, "profertil/portada-eje/media", eje); os.makedirs(m, exist_ok=True)
    recorte(m + "/hero", d["hero"], 4 / 3, 3200, calidad=76); recorte(m + "/hero-chica", d.get("chica", d["hero"]), 4 / 3, 1700, calidad=76)
    recorte(m + "/cifras", d["cifras"], .7, 2560, calidad=74); recorte(m + "/cifras-chica", d["cifras"], .7, 1400, calidad=76)
    recorte(m + "/cifras-vidrio", d["cifras"], .7, 480, ",gblur=sigma=5,colorchannelmixer=rr=.7:gg=.7:bb=.7")
    for n, s in d["filas"].items(): recorte(f"{m}/fila-{n}", s, 1.5, *((2880, "", 74) if eje in PANTALLA else (2000,)))
    if eje in PANTALLA:
        for n in d["filas"]:
            g = f"{m}/fila-{n}"; W, H = medida(g + ".webp"); w = int(H * .6)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", g + ".webp", "-frames:v", "1", "-vf", f"crop={w}:{H}:{int((W - w) * FOCO.get(n, 50) / 100)}:0,scale=-2:'min({H},1800)':flags=lanczos", g + ".png"], check=True)
            subprocess.run(["cwebp", "-quiet", "-metadata", "none", "-q", "76", g + ".png", "-o", g + "-chica.webp"], check=True); os.remove(g + ".png")
    for n, (forma, *s) in d["cierre"].items(): recorte(f"{m}/cierre-{n}", s, AR[forma] / 1.24, 1000)
    print(eje, round(sum(os.path.getsize(os.path.join(m, x)) for x in os.listdir(m)) / 1e6, 1), "MB")
if len(sys.argv) < 3 or "sostenibilidad" in sys.argv[2:]:
    for n, (forma, *s) in SUELTAS.items(): recorte(os.path.join(RAIZ, "profertil/portada-eje/media", n), s, AR[forma] / 1.24, 1000)
