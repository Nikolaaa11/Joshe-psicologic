'use client';

import { useRef, useState } from 'react';
import { motivos } from '@/lib/site';
import { elegirTema } from '@/lib/tema';

/**
 * Explorador de motivos de consulta.
 * En pantallas anchas: las frases a la izquierda y el detalle a la derecha.
 * En el móvil: una fila de fichas deslizable y el detalle debajo.
 */
export function Motivos() {
  const [activo, setActivo] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = motivos[activo];

  function ir(i: number) {
    const n = (i + motivos.length) % motivos.length;
    setActivo(n);
    tabs.current[n]?.focus();
  }

  function teclas(e: React.KeyboardEvent, i: number) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      ir(i + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      ir(i - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      ir(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      ir(motivos.length - 1);
    }
  }

  function empezar() {
    elegirTema(m.tema);
    document.getElementById('solicitud')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="motivos">
      <div className="motivos__lista" role="tablist" aria-label="Motivos de consulta" aria-orientation="vertical">
        {motivos.map((x, i) => (
          <button
            key={x.tema}
            ref={(n) => {
              tabs.current[i] = n;
            }}
            className="motivos__tab"
            role="tab"
            type="button"
            id={`motivo-tab-${x.tema}`}
            aria-selected={i === activo}
            aria-controls="motivo-panel"
            tabIndex={i === activo ? 0 : -1}
            onClick={() => setActivo(i)}
            onKeyDown={(e) => teclas(e, i)}
          >
            <span className="motivos__frase voz">«{x.frase}»</span>
            <span className="motivos__corto">{x.corto}</span>
          </button>
        ))}
      </div>

      <div
        className="motivos__panel"
        role="tabpanel"
        id="motivo-panel"
        aria-labelledby={`motivo-tab-${m.tema}`}
        tabIndex={0}
      >
        <div className="motivos__contenido" key={m.tema}>
          <p className="motivos__frase-panel voz">«{m.frase}»</p>
          <h3>{m.nombre}</h3>
          <p className="motivos__texto">{m.texto}</p>
          <button className="btn btn--primario" type="button" onClick={empezar}>
            Pedir una primera sesión
          </button>
        </div>
      </div>
    </div>
  );
}
