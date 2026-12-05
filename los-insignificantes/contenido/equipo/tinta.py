"""
Pasa los retratos del equipo a tinta azul, para que dos fotos hechas en sitios muy distintos
queden como un par.

    python3 contenido/equipo/tinta.py

Lee contenido/equipo/*-original.jpg y escribe public/equipo/<nombre>.jpg (480 × 600).
Para cambiar una foto: se reemplaza su «-original.jpg» por otra vertical y se vuelve a ejecutar.
Necesita Pillow (pip install pillow).
"""
from pathlib import Path

import math

from PIL import Image, ImageFilter, ImageOps

RAIZ = Path(__file__).resolve().parents[2]
# De la sombra a la luz: noche, tinta, un azul medio y el papel.
TONOS = [(0.0, (20, 27, 59)), (0.35, (39, 52, 104)), (0.7, (140, 152, 190)), (1.0, (246, 247, 250))]


def tono(v: float):
    for (a, ca), (b, cb) in zip(TONOS, TONOS[1:]):
        if v <= b:
            t = (v - a) / (b - a)
            return tuple(round(x + (y - x) * t) for x, y in zip(ca, cb))
    return TONOS[-1][1]


TABLA = [tono(i / 255) for i in range(256)]
OBJETIVO = 0.56

for original in sorted((RAIZ / 'contenido' / 'equipo').glob('*-original.jpg')):
    nombre = original.name.replace('-original.jpg', '.jpg')
    im = ImageOps.fit(Image.open(original).convert('L'), (480, 600), Image.LANCZOS, centering=(0.5, 0.35))
    # Un desenfoque mínimo esconde los bloques de compresión de las fotos pequeñas.
    im = ImageOps.autocontrast(im.filter(ImageFilter.GaussianBlur(0.5)), cutoff=0.5)
    # Mismo brillo para las dos: la zona de la cara se lleva a un gris medio.
    cara = im.crop((150, 120, 330, 360))
    media = sum(i * n for i, n in enumerate(cara.histogram())) / (cara.width * cara.height) / 255
    gamma = math.log(OBJETIVO) / math.log(max(0.05, min(0.95, media)))
    im = im.point([round(255 * (i / 255) ** gamma) for i in range(256)])
    color = Image.merge('RGB', [im.point([c[i] for c in TABLA]) for i in range(3)])
    color.save(RAIZ / 'public' / 'equipo' / nombre, quality=86, optimize=True, progressive=True)
    print(nombre)
