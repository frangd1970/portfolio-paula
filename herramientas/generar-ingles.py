"""Genera la versión en inglés de la web en /en/ a partir de las páginas en español y en.js.

Uso (desde la carpeta de la web):  python3 herramientas/generar-ingles.py
Ejecútalo cada vez que cambies una página en español o en.js. No edites a mano los archivos de en/.
"""
import html, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOM = "https://www.paulacarrascoiglesias.com"
PAGS = ["index.html", "sobre-mi.html", "colaboraciones.html", "biblioteca.html", "biblioteca-completa.html",
        "biblioteca-pequena.html", "carta.html", "contacto.html", "preguntas.html"]
CSS_LANG = ".lang a{opacity:.55;padding:4px 2px}.lang a[aria-current=true]{opacity:1;font-weight:700}.lang a:hover{opacity:1}"

def leer(p):
    with open(os.path.join(RAIZ, p), encoding="utf-8", newline="") as f: return f.read()
def escribir(p, s):
    os.makedirs(os.path.dirname(os.path.join(RAIZ, p)) or RAIZ, exist_ok=True)
    with open(os.path.join(RAIZ, p), "w", encoding="utf-8", newline="") as f: f.write(s)

js = leer("en.js")
EN = json.loads(js[js.index("{"):js.rindex("}") + 1])

def url_es(p): return "/" if p == "index.html" else "/" + p
def url_en(p): return "/en/" if p == "index.html" else "/en/" + p

def comun(s, p, lengua):
    """Cambios que llevan las dos versiones: selector de idioma con enlaces, hreflang y sin autodetección."""
    cur = lambda l: ' aria-current="true"' if l == lengua else ""
    sel = (f'<span class="lang" role="group" aria-label="Idioma"><a href="{url_es(p)}" hreflang="es" lang="es"{cur("es")}>ES</a>'
           f' / <a href="{url_en(p)}" hreflang="en" lang="en"{cur("en")}>EN</a></span>')
    s, n = re.subn(r'<span class="lang"[^>]*>.*?</span>', lambda m: sel, s, count=1, flags=re.S)
    assert n == 1, ("selector", p)
    s = re.sub(r"let l0=null;.*?if\(l0==='en'\)setL\('en'\);", "try{localStorage.removeItem('lang')}catch(_){}", s, flags=re.S)
    if CSS_LANG not in s: s = s.replace("</style>", CSS_LANG + "</style>", 1)
    s = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', "", s)
    alt = (f'<link rel="alternate" hreflang="es" href="{DOM}{url_es(p)}"><link rel="alternate" hreflang="en" href="{DOM}{url_en(p)}">'
           f'<link rel="alternate" hreflang="x-default" href="{DOM}{url_es(p)}">')
    s, n = re.subn(r'(<link rel="canonical" href="[^"]*">)', lambda m: m.group(1) + alt, s, count=1)
    assert n == 1, ("canonical", p)
    return s

def traducir_texto(t):
    k = re.sub(r"\s+", " ", html.unescape(t)).strip()
    if not k or k not in EN: return t
    v = html.unescape(t)
    nuevo = v.replace(k, EN[k]) if k in v else EN[k]
    return html.escape(nuevo, quote=False)

ATRS = ("alt", "placeholder", "title", "aria-label")
def traducir_etiqueta(tag, p):
    def atr(m):
        nombre, val = m.group(1), m.group(2)
        crudo = html.unescape(val).strip()
        if (nombre in ATRS or (nombre == "content" and re.search(r'(name="description"|property="og:(title|description|image:alt)")', tag))) and crudo in EN:
            return f'{nombre}="{html.escape(EN[crudo])}"'
        if nombre in ("href", "src", "poster", "srcset", "action") and not re.match(r"(https?:|/|#|mailto:|tel:|data:|javascript:)", val):
            base = val.split("#")[0]
            if base.endswith(".html"):
                frag = val[len(base):]
                return f'{nombre}="{url_en(base)}{frag}"'
            if nombre == "srcset":
                return f'{nombre}="' + ", ".join("/" + x.strip() for x in val.split(",")) + '"'
            return f'{nombre}="/{val}"'
        return m.group(0)
    return re.sub(r'([a-zA-Z-]+)="([^"]*)"', atr, tag)

def a_ingles(s, p):
    trozos = re.split(r"(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<[^>]+>)", s, flags=re.S)
    out = []
    for t in trozos:
        if t.startswith("<script"):
            t = re.sub(r'src="(?!https?:|/)([^"]+)"', r'src="/\1"', t)
            out.append(t)
        elif t.startswith("<style") or t.startswith("<!--"): out.append(t)
        elif t.startswith("<"): out.append(traducir_etiqueta(t, p))
        else: out.append(traducir_texto(t))
    s = "".join(out)
    s = s.replace('<html lang="es"', '<html lang="en"', 1)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{DOM}{url_en(p)}">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{DOM}{url_en(p)}">', s, count=1)
    s = s.replace('<meta property="og:locale" content="es_ES">', '<meta property="og:locale" content="en_GB">', 1)
    return s

for p in PAGS:
    es = comun(leer(p), p, "es")
    escribir(p, es)
    escribir("en/" + p, a_ingles(comun(leer(p), p, "en"), p))
print("Hecho:", len(PAGS), "páginas en español y", len(PAGS), "en en/")
