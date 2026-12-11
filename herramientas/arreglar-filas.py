"""Recalcula las filas de fotos de la biblioteca (--s y --n) para que todas las fotos de una fila midan lo mismo de alto.

Uso (desde la carpeta de la web):  python3 herramientas/arreglar-filas.py
Así quien mueva, quite o añada fotos en una fila (<div class="jr fit" ...>) solo tiene que mover las etiquetas <a class="vz">.
"""
import os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fila(m):
    cuerpo = m.group(3)
    rs = [float(x) for x in re.findall(r'<a class="vz[^"]*" style="--r:([\d.]+)"', cuerpo)]
    if not rs:
        return ""  # fila vacía: se quita
    cls = "jr fit" + (" lsrow" if all(r > 1 for r in rs) else "")
    return f'<div class="{cls}" style="--s:{sum(rs):.4f};--n:{len(rs)}">{cuerpo}</div>'

cambiados = 0
VISTAS = os.path.join(RAIZ, "src", "views")
for p in sorted(os.listdir(VISTAS)):
    if not p.endswith(".astro"):
        continue
    ruta = os.path.join(VISTAS, p)
    with open(ruta, encoding="utf-8", newline="") as f:
        s = f.read()
    n = re.sub(r'<div class="jr fit( lsrow)?" style="([^"]*)">((?:(?!<div).)*?)</div>', fila, s, flags=re.S)
    n = re.sub(r'<div class="hoja fade"></div>', "", n)  # hojas que se han quedado sin fotos
    n = re.sub(r'<div class="jr"></div>', "", n)  # filas vacías de la biblioteca completa
    if n != s:
        with open(ruta, "w", encoding="utf-8", newline="") as f:
            f.write(n)
        cambiados += 1
print("Filas revisadas. Páginas cambiadas:", cambiados)
