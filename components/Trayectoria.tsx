'use client';

import { useEffect, useRef, useState } from 'react';
import { trayectoria } from '@/lib/site';
import { IconoAnterior, IconoSiguiente } from './Iconos';

/** Carrusel de la trayectoria: se desliza con el dedo, con el trackpad o con los botones. */
export function Trayectoria() {
  const carril = useRef<HTMLOListElement>(null);
  const [puede, setPuede] = useState({ atras: false, adelante: true });

  useEffect(() => {
    const el = carril.current;
    if (!el) return;
    const medir = () =>
      setPuede({
        atras: el.scrollLeft > 8,
        adelante: el.scrollLeft + el.clientWidth < el.scrollWidth - 8,
      });
    medir();
    el.addEventListener('scroll', medir, { passive: true });
    window.addEventListener('resize', medir);
    return () => {
      el.removeEventListener('scroll', medir);
      window.removeEventListener('resize', medir);
    };
  }, []);

  function mover(direccion: 1 | -1) {
    const el = carril.current;
    const ficha = el?.querySelector('li');
    if (!el || !ficha) return;
    const paso = ficha.getBoundingClientRect().width + 20;
    el.scrollBy({ left: direccion * paso * (window.innerWidth > 860 ? 2 : 1), behavior: 'smooth' });
  }

  return (
    <div className="trayectoria">
      <div className="trayectoria__cima contenedor">
        <h3>Formación y trayectoria</h3>
        <div className="trayectoria__botones">
          <button type="button" className="redondo" onClick={() => mover(-1)} disabled={!puede.atras} aria-label="Ver etapas anteriores">
            <IconoAnterior />
          </button>
          <button type="button" className="redondo" onClick={() => mover(1)} disabled={!puede.adelante} aria-label="Ver etapas siguientes">
            <IconoSiguiente />
          </button>
        </div>
      </div>
      <ol className="trayectoria__carril" ref={carril} tabIndex={0} aria-label="Formación y trayectoria, en orden cronológico">
        {trayectoria.map((t) => (
          <li key={t.periodo + t.cargo}>
            <p className="trayectoria__periodo">{t.periodo}</p>
            <h4>{t.cargo}</h4>
            <p className="trayectoria__lugar">{t.lugar}</p>
            {t.detalle && <p className="trayectoria__detalle">{t.detalle}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
