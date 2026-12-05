#!/usr/bin/env python3
"""Publica en Instagram las piezas de calendario.json con la API de publicación de contenido.

    python3 fuente/publicar.py comprobar          # cuenta, límites y que cada archivo se pueda descargar
    python3 fuente/publicar.py hoy                # lo que toca hoy (hora de Madrid) y aún no está publicado
    python3 fuente/publicar.py manifiesto ...     # piezas concretas, por su id
    python3 fuente/publicar.py hoy --prueba       # dice qué haría, sin publicar

Instagram descarga cada imagen y cada vídeo desde una dirección pública: aquí, el archivo en GitHub en el
commit actual. Por eso, antes de publicar, el commit tiene que estar subido al repositorio.

El identificador de acceso no se guarda en ningún archivo. Se lee de la variable INSTAGRAM_TOKEN; si no está,
las peticiones salen sin él, para el caso en que un proxy lo añade por su cuenta (como en las sesiones en la nube).
"""
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

API = 'https://graph.instagram.com/v23.0'
RAIZ = Path(__file__).resolve().parent.parent  # contenido/instagram
REPO = 'Nikolaaa11/Joshe-psicologic'
CALENDARIO = json.loads((RAIZ / 'calendario.json').read_text(encoding='utf-8'))
TOKEN = os.environ.get('INSTAGRAM_TOKEN')


class ErrorApi(Exception):
    pass


def llamar(metodo, ruta, datos=None):
    url = ruta if ruta.startswith('http') else API + ruta
    cuerpo = urllib.parse.urlencode(datos).encode() if datos else None
    peticion = urllib.request.Request(url, data=cuerpo, method=metodo)
    if TOKEN:
        peticion.add_header('Authorization', 'Bearer ' + TOKEN)
    try:
        with urllib.request.urlopen(peticion, timeout=60) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        texto = e.read().decode(errors='replace')
        try:
            error = json.loads(texto)['error']
            raise ErrorApi(f"{error.get('message')} (código {error.get('code')}, {error.get('error_user_msg', '')})")
        except (ValueError, KeyError):
            raise ErrorApi(f'HTTP {e.code}: {texto[:300]}')


def base_publica():
    """Dirección pública de la carpeta en el commit actual, que tiene que estar ya en GitHub."""
    sha = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=RAIZ, text=True).strip()
    prefijo = subprocess.check_output(['git', 'rev-parse', '--show-prefix'], cwd=RAIZ, text=True).strip()
    return f'https://raw.githubusercontent.com/{REPO}/{sha}/{prefijo}'


def archivos(pieza):
    if pieza['tipo'] == 'reel':
        return [pieza['video'], pieza['portada']]
    carpeta = RAIZ / pieza['carpeta']
    fotos = sorted(carpeta.glob('*.jpg'), key=lambda p: int(p.stem))
    return [str(p.relative_to(RAIZ)) for p in fotos]


def texto(pieza):
    partes = [pieza['texto']]
    if pieza.get('ia'):
        partes.append(CALENDARIO['nota_ia'])
    partes.append(CALENDARIO['etiquetas'])
    return '\n\n'.join(partes)


def cuenta():
    yo = llamar('GET', '/me?fields=user_id,username,account_type,media_count')
    return yo


def publicadas(ig):
    """Primeras líneas de los textos ya publicados, para no repetir nada."""
    datos = llamar('GET', f'/{ig}/media?fields=caption&limit=100')
    return {(m.get('caption') or '').split('\n')[0].strip() for m in datos.get('data', [])}


def esperar(contenedor, limite=600):
    inicio = time.time()
    while True:
        estado = llamar('GET', f'/{contenedor}?fields=status_code,status')
        codigo = estado.get('status_code')
        if codigo == 'FINISHED':
            return
        if codigo in ('ERROR', 'EXPIRED'):
            raise ErrorApi(f"Instagram no pudo procesar el archivo: {estado.get('status')}")
        if time.time() - inicio > limite:
            raise ErrorApi('Instagram tarda demasiado en procesar el archivo')
        time.sleep(5)


def crear(ig, datos):
    """Crea un contenedor; si Instagram no acepta el texto alternativo, lo vuelve a intentar sin él."""
    try:
        return llamar('POST', f'/{ig}/media', datos)['id']
    except ErrorApi as e:
        if 'alt_text' in datos and 'alt_text' in str(e):
            print('   (Instagram no acepta aquí texto alternativo; se publica sin él)')
            datos = {k: v for k, v in datos.items() if k != 'alt_text'}
            return llamar('POST', f'/{ig}/media', datos)['id']
        raise


def publicar(ig, pieza, base):
    rutas = archivos(pieza)
    if pieza['tipo'] == 'reel':
        contenedor = crear(ig, {
            'media_type': 'REELS',
            'video_url': base + rutas[0],
            'cover_url': base + rutas[1],
            'caption': texto(pieza),
            'share_to_feed': 'true',
        })
    else:
        alt = pieza.get('alt', [])
        hijos = []
        for n, ruta in enumerate(rutas):
            datos = {'image_url': base + ruta, 'is_carousel_item': 'true'}
            if n < len(alt):
                datos['alt_text'] = alt[n]
            hijos.append(crear(ig, datos))
        for hijo in hijos:
            esperar(hijo)
        contenedor = crear(ig, {'media_type': 'CAROUSEL', 'children': ','.join(hijos), 'caption': texto(pieza)})
    esperar(contenedor)
    publicado = llamar('POST', f'/{ig}/media_publish', {'creation_id': contenedor})
    enlace = llamar('GET', f"/{publicado['id']}?fields=permalink").get('permalink')
    return enlace


def comprobar(base):
    yo = cuenta()
    print(f"Cuenta: @{yo.get('username')} ({yo.get('account_type')}), {yo.get('media_count')} publicaciones")
    limite = llamar('GET', f"/{yo['user_id']}/content_publishing_limit?fields=quota_usage,config")
    print('Límite de publicación:', json.dumps(limite.get('data', limite), ensure_ascii=False))
    faltan = 0
    for pieza in CALENDARIO['piezas']:
        for ruta in archivos(pieza):
            try:
                urllib.request.urlopen(urllib.request.Request(base + ruta, method='HEAD'), timeout=30)
            except urllib.error.URLError as e:
                faltan += 1
                print(f'   No se puede descargar {ruta}: {e}')
    print('Archivos: todos accesibles' if not faltan else f'Archivos: {faltan} sin acceso (¿falta subir el commit?)')
    return yo


def main():
    argumentos = [a for a in sys.argv[1:] if not a.startswith('--')]
    prueba = '--prueba' in sys.argv
    if not argumentos:
        print(__doc__)
        sys.exit(1)
    base = base_publica()
    if argumentos == ['comprobar']:
        comprobar(base)
        return
    if argumentos == ['hoy']:
        hoy = datetime.now(ZoneInfo(CALENDARIO['zona'])).date().isoformat()
        piezas = [p for p in CALENDARIO['piezas'] if p['fecha'] == hoy]
    else:
        por_id = {p['id']: p for p in CALENDARIO['piezas']}
        desconocidas = [a for a in argumentos if a not in por_id]
        if desconocidas:
            sys.exit('No están en el calendario: ' + ', '.join(desconocidas))
        piezas = [por_id[a] for a in argumentos]
    if not piezas:
        print('Hoy no toca publicar nada.')
        return
    yo = cuenta()
    ig = yo['user_id']
    hechas = publicadas(ig)
    errores = 0
    for pieza in piezas:
        primera = pieza['texto'].split('\n')[0].strip()
        if primera in hechas:
            print(f"· {pieza['id']}: ya estaba publicada, no se repite")
            continue
        if prueba:
            print(f"· {pieza['id']}: se publicaría ({pieza['tipo']}, {len(archivos(pieza))} archivos)")
            continue
        print(f"· {pieza['id']}: publicando…", flush=True)
        try:
            print('   ', publicar(ig, pieza, base))
        except ErrorApi as e:
            errores += 1
            print(f'   Error: {e}')
    sys.exit(1 if errores else 0)


if __name__ == '__main__':
    main()
