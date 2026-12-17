"""Recortes de las fotos de las portadas de eje. Uso: python3 scripts/portadas-fotos.py <carpeta de originales> [eje]

Deja en profertil/portada-eje/media/<eje>/ las medidas que usa la plantilla:
  hero 4:3, cifras vertical 7:10 (y la copia desenfocada para las tarjetas de vidrio), fila-* 3:2
  y cierre-* con la proporción de su Forma más el 24% que recorre la foto adentro.
Hero, cifras y filas llevan además una copia *-chica para celular (hasta 760 px), con su propio encuadre: ver CELULAR.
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
  "empresa": dict(hero=(os.path.join(ORIG, "Fotos/Planta/planta-portada-empresa.jpg"), .5, .5, 1), cifras=("S181", .5, .5, 1),
    filas=dict(produccion=("S194", .5, .5, 1), distribucion=("P78", .5, .5, 1), equipo=(PL+"15", .55, .5, 1), integridad=("S79", .5, .5, 1)),
    cierre={"quienes-somos": ("trigo", VI+"01", .42, .5, 1), "produccion": ("industria", "P89", .5, .5, 1.1), "logistica": ("capas", TN+"01", .42, .5, 1.1),
            "personas": ("flor", "S104", .72, .42, 1.15), "compliance": ("escudo", "S22", .66, .5, 1)}),
  "comercial": dict(hero=(CA+"04", .5, .5, 1), cifras=(VI+"03", .5, .5, 1),
    filas=dict(productos=("S174", .5, .5, 1), dosis=("H94", .5, .5, 1), ensayos=("C128", .5, .5, 1), zona=(VI+"11", .5, .5, 1)),
    cierre={"productos": ("urea", "S180", .5, .5, 1), "servicios": ("hoja", VI+"20", .6, .5, 1), "seguridad": ("escudo", "S142", .75, .45, 1), "innovacion": ("lupa", "S161", .7, .4, 1.3)}),
  "empleo-y-formacion": dict(hero=("S68", .44, .5, 1), cifras=("S158", .5, .5, 1),
    filas=dict(becas=(E14, .3, .42, 1.45), pasantias=("S146", .5, .5, 1), movilidad=("S118", .5, .5, 1), clima=("S83", .5, .5, 1)),
    cierre={"becas": ("plantas", E62, .48, .4, 1.1), "pasantias": ("lupa", "S155", .47, .42, 1), "empleo": ("casco", "S200", .5, .3, 1.4)}),
  "finanzas": dict(hero=("S54", .5, .5, 1), cifras=(BA+"01", .42, .5, 1),
    filas=dict(balances=("S26", .5, .5, 1), gobierno=("S58", .5, .5, 1), deuda=("S45", .5, .5, 1)),
    cierre={"situacion": ("grafico", "S24", .45, .5, 1.1), "gobierno": ("escudo", "S44", .5, .5, 1), "deuda": ("barras", "S42", .8, .4, 1), "memoria": ("capas", "S25", .35, .5, 1)}),
  "proveedores": dict(hero=("P21", .5, .5, 1), cifras=("P84", .42, .5, 1),
    filas=dict(alta=("S136", .5, .5, 1), condiciones=("S115", .5, .5, 1), ariba=("S60", .5, .5, 1), ingreso=("S203", .5, .5, 1)),
    cierre={"alta": ("casco", "S5", .5, .5, 1.1), "ariba": ("lupa", "S99", .35, .5, 1), "legajo": ("capas", "S126", .7, .42, 1.1)}),
}
# Sostenibilidad es la plantilla: sus fotos viven sueltas en media/. Acá solo los recortes del cierre que salen de la biblioteca.
SUELTAS = {"cierre-certificaciones": ("industria", "S150", .7, .45, 1.1), "cierre-comunidad": ("plantas", "H38", .45, .5, 1.1), "cierre-reporte": ("lupa", "C28", .5, .45, 1.2)}

usadas = [s[0] for d in FOTOS.values() for s in (d["hero"], d["cifras"], *d["filas"].values(), *(c[1:] for c in d["cierre"].values()))] + [s[1] for s in SUELTAS.values()]
repetidas = {f for f in usadas if usadas.count(f) > 1}
if repetidas: sys.exit(f"Fotos repetidas entre portadas: {', '.join(sorted(repetidas))}")

PANTALLA = ("empresa", "comercial", "empleo-y-formacion")   # las que llevan las filas como fotos a pantalla completa
# Encuadre en celular: (centro x, centro y, zoom) sobre la foto original. El teléfono muestra una franja angosta, cerca del
# 26% del ancho en el hero, el 30% en las fotos a pantalla completa y el 49% en las filas: el motivo va en ese centro, sin
# caras cortadas en los bordes. En las de pantalla completa el texto tapa el medio: el motivo conviene arriba o abajo.
CELULAR = {
  "empresa": dict(hero=(.47, .5, 1), produccion=(.46, .5, 1), distribucion=(.47, .5, 1), equipo=(.64, .5, 1), integridad=(.69, .5, 1)),
  "comercial": dict(hero=(.5, .5, 1), productos=(.46, .5, 1), dosis=(.55, .5, 1), ensayos=(.65, .5, 1), zona=(.46, .5, 1)),
  "empleo-y-formacion": dict(hero=(.515, .5, 1), becas=(.49, .42, 1.45), pasantias=(.41, .5, 1), movilidad=(.735, .5, 1), clima=(.19, .5, 1)),
  "finanzas": dict(hero=(.64, .5, 1), balances=(.75, .5, 1), gobierno=(.40, .5, 1), deuda=(.68, .5, 1)),
  "proveedores": dict(hero=(.49, .5, 1), alta=(.58, .5, 1), condiciones=(.64, .5, 1), ariba=(.35, .5, 1), ingreso=(.52, .5, 1)),
  # Sostenibilidad: sobre las fotos grandes de media/.
  "sostenibilidad": dict(hero=(.45, .5, 1), reporte=(.42, .5, 1), certificaciones=(.5, .45, 1), ambiente=(.25, .7, 1.5), comunidad=(.35, .5, 1)),
}
# Proporción y alto de cada copia. Cifras es el centro exacto de la grande: así el vidrio de las tarjetas sigue calzando.
CHICA = dict(hero=(.95, 1600), cifras=(.34, 2400), pantalla=(.5, 1700), fila=(.9, 1300))

def origen(f):
    if f[0] == "S" and f[1:].isdigit(): return SES % f[1:]
    if f[0] in BIB and f[1:].isdigit(): return glob.glob(os.path.join(ORIG, "Actualizacion sistema de Marca/Recursos", f"{BIB[f[0]]}-{int(f[1:]):03d}-*.jpg"))[0]
    return os.path.join(EPT, f[1:]) if f[0] == "E" else os.path.join(PRENSA, f + ".webp")

def medida(f):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "default=nw=1", f], capture_output=True, text=True).stdout
    d = dict(l.split("=") for l in o.split()); w, h = int(d["width"]), int(d["height"])
    return (h, w) if abs(int(d.get("rotation", 0))) == 90 else (w, h)

def recorte(dest, spec, prop, ancho, extra="", calidad=72, dentro=None):
    foto, cx, cy, zoom = spec; f = foto if os.path.isabs(foto) else origen(foto); W, H = medida(f)
    w = min(W, H * prop) / zoom; h = w / prop
    x = min(max(cx * W - w / 2, 0), W - w); y = min(max(cy * H - h / 2, 0), H - h); 
    if dentro: x += (w - h * dentro) / 2; w = h * dentro; prop = dentro
    ancho = min(ancho, round(w)) if not extra else ancho
    vf = f"crop={int(w)}:{int(h)}:{int(x)}:{int(y)},scale={ancho}:{round(ancho / prop)}:flags=lanczos{extra}"
    png = dest + ".png"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f, "-frames:v", "1", "-vf", vf, png], check=True)
    subprocess.run(["cwebp", "-quiet", "-m", "6", "-sharp_yuv", "-metadata", "none", "-q", str(calidad), png, "-o", dest + ".webp"], check=True); os.remove(png)

def chica(m, eje, n, foto, tipo, calidad):
    prop, alto = CHICA[tipo]
    recorte(f"{m}/{n if n == 'hero' else 'fila-' + n}-chica", (foto, *CELULAR[eje][n]), prop, round(prop * alto), calidad=calidad)

for eje, d in FOTOS.items():
    if len(sys.argv) > 2 and eje not in sys.argv[2:]: continue
    m = os.path.join(RAIZ, "profertil/portada-eje/media", eje); os.makedirs(m, exist_ok=True)
    recorte(m + "/hero", d["hero"], 4 / 3, 2880, calidad=66); chica(m, eje, "hero", d["hero"][0], "hero", 66)
    recorte(m + "/cifras", d["cifras"], .7, 2400, calidad=64)
    recorte(m + "/cifras-chica", d["cifras"], .7, round(.34 * CHICA["cifras"][1]), calidad=64, dentro=.34)
    recorte(m + "/cifras-vidrio", d["cifras"], .7, 480, ",gblur=sigma=5,colorchannelmixer=rr=.7:gg=.7:bb=.7")
    for n, s in d["filas"].items():   # a pantalla completa van bajo un filtro negro: aguantan más compresión
        pantalla = eje in PANTALLA
        recorte(f"{m}/fila-{n}", s, 1.5, 2560 if pantalla else 2000, calidad=60 if pantalla else 70)
        chica(m, eje, n, s[0], "pantalla" if pantalla else "fila", 62 if pantalla else 68)
    for n, (forma, *s) in d["cierre"].items(): recorte(f"{m}/cierre-{n}", s, AR[forma] / 1.24, 900)
    print(eje, round(sum(os.path.getsize(os.path.join(m, x)) for x in os.listdir(m)) / 1e6, 1), "MB")
if len(sys.argv) < 3 or "sostenibilidad" in sys.argv[2:]:
    m = os.path.join(RAIZ, "profertil/portada-eje/media")
    chica(m, "sostenibilidad", "hero", m + "/hero.webp", "hero", 66)
    recorte(m + "/cifras-chica", (m + "/cifras.webp", .5, .5, 1), .7, round(.34 * CHICA["cifras"][1]), calidad=64, dentro=.34)
    for n in ("reporte", "certificaciones", "ambiente", "comunidad"): chica(m, "sostenibilidad", n, f"{m}/fila-{n}.webp", "fila", 68)
    for n, (forma, *s) in SUELTAS.items(): recorte(os.path.join(RAIZ, "profertil/portada-eje/media", n), s, AR[forma] / 1.24, 900)
