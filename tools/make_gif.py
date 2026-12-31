#!/usr/bin/env python3
"""Arma un GIF animado a partir de cuadros clave.

Uso:
  python3 tools/make_gif.py <id>
Lee frames/<id>/*.jpg|png en orden alfabético (a, b, c...) y genera gifs/<id>.gif
con transiciones suaves de ida y vuelta (a → b → ... → a).
"""
import sys
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
TAM = (640, 480)        # 4:3, igual que las tarjetas
PAUSA = 1100            # ms en cada posición clave
PASOS = 6               # cuadros de transición
DUR_PASO = 55           # ms por cuadro de transición


def cargar(p: Path) -> Image.Image:
    im = Image.open(p).convert("RGB")
    # recorte centrado a 4:3 y redimensionado
    w, h = im.size
    obj = TAM[0] / TAM[1]
    if w / h > obj:
        nw = int(h * obj); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / obj); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return im.resize(TAM, Image.LANCZOS)


def main(ej_id: str) -> None:
    carpeta = RAIZ / "frames" / ej_id
    claves = [cargar(p) for p in sorted(carpeta.iterdir()) if p.suffix.lower() in {".jpg", ".jpeg", ".png"}]
    if len(claves) < 2:
        sys.exit(f"Se necesitan al menos 2 cuadros en {carpeta}")

    ciclo = claves + claves[-2:0:-1]  # ida y vuelta
    cuadros, duraciones = [], []
    for i, actual in enumerate(ciclo):
        sig = ciclo[(i + 1) % len(ciclo)]
        cuadros.append(actual); duraciones.append(PAUSA)
        for k in range(1, PASOS + 1):
            t = k / (PASOS + 1)
            t = t * t * (3 - 2 * t)  # ease in-out
            cuadros.append(Image.blend(actual, sig, t)); duraciones.append(DUR_PASO)

    pal = [c.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for c in cuadros]
    salida = RAIZ / "gifs" / f"{ej_id}.gif"
    pal[0].save(salida, save_all=True, append_images=pal[1:], duration=duraciones, loop=0, optimize=True, disposal=1)
    print(f"{salida.relative_to(RAIZ)}  {len(cuadros)} cuadros  {salida.stat().st_size // 1024} KB")


if __name__ == "__main__":
    for arg in sys.argv[1:]:
        main(arg)
