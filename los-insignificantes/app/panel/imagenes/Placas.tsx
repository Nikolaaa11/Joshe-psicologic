'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Marca } from '@/components/Marca';
import { MANIFIESTO, SERIES, type SerieId } from '@/lib/manifiesto';
import { ALTO, ANCHO, cargarFuentes, dibujar, leerFuentes, type Fondo, type Fuentes, type Placa } from '@/lib/placa';
import { sitio } from '@/lib/sitio';

const GUARDADO = 'placas-v1';
const VACIA: Placa = { titulo: '', cuerpo: '', pie: '', fondo: 'papel' };

type Borrador = { serie: SerieId; placas: Placa[] };

function nombreSerie(id: SerieId): string {
  return id === 'libre' ? '' : (SERIES.find((s) => s.id === id)?.nombre ?? '');
}

function encabezado(b: Borrador, i: number) {
  return {
    serie: nombreSerie(b.serie),
    numero: b.placas.length > 1 ? `${i + 1}/${b.placas.length}` : '',
    cuenta: `@${sitio.instagram}`,
  };
}

function bajar(canvas: HTMLCanvasElement, nombre: string): Promise<void> {
  return new Promise((listo) => {
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = nombre;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      }
      listo();
    }, 'image/png');
  });
}

/**
 * Convierte texto en imágenes de Instagram con la identidad de la marca.
 * El borrador se guarda solo en este navegador.
 */
export function Placas() {
  const [borrador, setBorrador] = useState<Borrador>({ serie: 'semana', placas: [{ ...VACIA }] });
  const [indice, setIndice] = useState(0);
  const [fuentes, setFuentes] = useState<Fuentes | null>(null);
  const [aviso, setAviso] = useState('');
  const lienzo = useRef<HTMLCanvasElement>(null);

  const total = borrador.placas.length;
  const i = Math.min(indice, total - 1);
  const placa = borrador.placas[i];

  // Recuperar lo que se estaba escribiendo y esperar a que estén las tipografías.
  useEffect(() => {
    try {
      const previo = JSON.parse(window.localStorage.getItem(GUARDADO) ?? 'null') as Borrador | null;
      if (previo && Array.isArray(previo.placas) && previo.placas.length) setBorrador(previo);
    } catch {
      // Sin almacenamiento del navegador se empieza de cero.
    }
    const f = leerFuentes();
    cargarFuentes(f).then(() => setFuentes(f));
  }, []);

  useEffect(() => {
    if (!fuentes || !lienzo.current) return;
    dibujar(lienzo.current, placa, encabezado(borrador, i), fuentes);
    try {
      window.localStorage.setItem(GUARDADO, JSON.stringify(borrador));
    } catch {
      // No poder guardar el borrador no impide seguir.
    }
  }, [fuentes, borrador, placa, i]);

  function avisar(texto: string) {
    setAviso(texto);
    setTimeout(() => setAviso(''), 3200);
  }

  function cambiar(cambio: Partial<Placa>) {
    setBorrador((b) => ({ ...b, placas: b.placas.map((p, n) => (n === i ? { ...p, ...cambio } : p)) }));
  }

  function agregar() {
    setBorrador((b) => ({ ...b, placas: [...b.placas.slice(0, i + 1), { ...VACIA }, ...b.placas.slice(i + 1)] }));
    setIndice(i + 1);
  }

  function quitar() {
    if (total === 1) {
      setBorrador((b) => ({ ...b, placas: [{ ...VACIA }] }));
      return;
    }
    setBorrador((b) => ({ ...b, placas: b.placas.filter((_, n) => n !== i) }));
    setIndice(Math.max(0, i - 1));
  }

  function reemplazar(nuevo: Borrador, hecho: string) {
    const escrito = borrador.placas.some((p) => p.titulo.trim() || p.cuerpo.trim());
    if (escrito && !window.confirm('Se va a sustituir lo que hay escrito. ¿Continuamos?')) return;
    setBorrador(nuevo);
    setIndice(0);
    avisar(hecho);
  }

  function archivo(n: number): string {
    const serie = borrador.serie === 'libre' ? 'imagen' : borrador.serie;
    return `insignificantes-${serie}-${String(n + 1).padStart(2, '0')}.png`;
  }

  async function descargarEsta() {
    if (lienzo.current) await bajar(lienzo.current, archivo(i));
  }

  async function descargarTodas() {
    if (!fuentes) return;
    const aparte = document.createElement('canvas');
    for (let n = 0; n < total; n++) {
      dibujar(aparte, borrador.placas[n], encabezado(borrador, n), fuentes);
      await bajar(aparte, archivo(n));
      // Una pausa corta: algunos navegadores descartan descargas seguidas.
      await new Promise((r) => setTimeout(r, 350));
    }
    avisar(`${total} imágenes descargadas`);
  }

  return (
    <div className="panel">
      <header className="panel__cabecera">
        <div>
          <Marca />
          <h1>Imágenes</h1>
        </div>
        <div className="panel__acciones">
          <Link className="enlace" href="/panel">
            Ir al registro
          </Link>
          <a className="enlace" href="/" target="_blank" rel="noopener">
            Ver el sitio
          </a>
        </div>
      </header>

      <p className="placas__intro">
        Escribe la frase y descarga la imagen lista para Instagram ({ANCHO} × {ALTO}). Una idea por imagen.
      </p>

      <div className="placas">
        <form className="hoja placas__texto" onSubmit={(e) => e.preventDefault()}>
          <div className="placas__barra">
            <strong>
              Imagen {i + 1} de {total}
            </strong>
            <div className="placas__pasos">
              <button className="enlace" type="button" onClick={() => setIndice(i - 1)} disabled={i === 0}>
                Anterior
              </button>
              <button className="enlace" type="button" onClick={() => setIndice(i + 1)} disabled={i === total - 1}>
                Siguiente
              </button>
            </div>
          </div>

          <div className="placas__campo">
            <label htmlFor="p-serie">Serie</label>
            <select
              id="p-serie"
              value={borrador.serie}
              onChange={(e) => setBorrador((b) => ({ ...b, serie: e.target.value as SerieId }))}
            >
              {SERIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="placas__campo">
            <label htmlFor="p-titulo">La frase</label>
            <textarea
              id="p-titulo"
              rows={3}
              maxLength={220}
              value={placa.titulo}
              onChange={(e) => cambiar({ titulo: e.target.value })}
              aria-describedby="p-ayuda"
            />
            <p className="menor" id="p-ayuda">
              Si escribes «insignificante», el «in» sale en rojo y rodeado con un círculo, como en la web. Si no, el punto final se
              convierte en un punto rojo. Lo que va *entre asteriscos* queda en cursiva.
            </p>
          </div>

          <div className="placas__campo">
            <label htmlFor="p-cuerpo">
              El texto <span className="menor">opcional</span>
            </label>
            <textarea
              id="p-cuerpo"
              rows={5}
              maxLength={600}
              value={placa.cuerpo}
              onChange={(e) => cambiar({ cuerpo: e.target.value })}
            />
          </div>

          <div className="placas__campo">
            <label htmlFor="p-pie">
              La fuente o una nota <span className="menor">opcional</span>
            </label>
            <input
              id="p-pie"
              type="text"
              maxLength={140}
              value={placa.pie}
              onChange={(e) => cambiar({ pie: e.target.value })}
              placeholder="Freud, Psicopatología de la vida cotidiana (1901)"
            />
          </div>

          <fieldset className="placas__campo">
            <legend>Fondo</legend>
            <div className="fichas">
              {(['papel', 'tinta'] as Fondo[]).map((f) => (
                <label className="ficha" key={f}>
                  <input type="radio" name="fondo" value={f} checked={placa.fondo === f} onChange={() => cambiar({ fondo: f })} />
                  <span>{f === 'papel' ? 'Papel' : 'Noche'}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="placas__barra">
            <button className="enlace" type="button" onClick={agregar}>
              Añadir una imagen después
            </button>
            <button className="enlace peligro" type="button" onClick={quitar}>
              {total === 1 ? 'Vaciar' : 'Quitar esta imagen'}
            </button>
          </div>
        </form>

        <div className="placas__vista">
          <canvas
            ref={lienzo}
            width={ANCHO}
            height={ALTO}
            role="img"
            aria-label={`Vista previa de la imagen ${i + 1}: ${placa.titulo || 'vacía'}`}
          />
          <div className="placas__descargas">
            <button className="boton" type="button" onClick={descargarEsta} disabled={!fuentes}>
              Descargar esta imagen
            </button>
            {total > 1 && (
              <button className="enlace" type="button" onClick={descargarTodas} disabled={!fuentes}>
                Descargar las {total}
              </button>
            )}
          </div>
          <div className="placas__descargas">
            <button
              className="enlace"
              type="button"
              onClick={() => reemplazar({ serie: 'manifiesto', placas: MANIFIESTO.map((p) => ({ ...p })) }, 'Manifiesto cargado')}
            >
              Cargar el borrador del manifiesto
            </button>
            <button
              className="enlace"
              type="button"
              onClick={() => reemplazar({ serie: borrador.serie, placas: [{ ...VACIA }] }, 'Hecho, en blanco')}
            >
              Empezar de cero
            </button>
          </div>
        </div>
      </div>

      <p className="panel__aviso" role="status" aria-live="polite" data-visible={aviso ? '' : undefined}>
        {aviso}
      </p>
    </div>
  );
}
