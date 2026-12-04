'use client';

import { useMemo, useState } from 'react';
import { horariosDelDia } from '@/lib/agenda';
import { diaLargo, horaEn } from '@/lib/calendario';
import { sitio } from '@/lib/sitio';

const SEMANA = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

function medianoche(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function mismoDia(a: Date | null, b: Date): boolean {
  return !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/**
 * Agenda propia: los horarios que se ofrecen, en la hora local de quien mira,
 * sin los que ya están tomados. `valor` es un instante en ISO; vacío si no eligió.
 */
export function Calendario({
  valor,
  ocupados,
  onCambio,
}: {
  valor: string;
  ocupados: ReadonlySet<string>;
  onCambio: (iso: string) => void;
}) {
  const elegido = valor ? new Date(valor) : null;

  const { hoy, ultimo } = useMemo(() => {
    const h = medianoche(new Date());
    return { hoy: h, ultimo: new Date(h.getFullYear(), h.getMonth(), h.getDate() + sitio.agenda.ventanaDias) };
  }, []);

  const [dia, setDia] = useState<Date | null>(() => (elegido ? medianoche(elegido) : null));
  const [mes, setMes] = useState(() => {
    const base = elegido ?? hoy;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const libres = (d: Date) => horariosDelDia(d).filter((t) => !ocupados.has(t.toISOString()));

  const nombreMes = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(mes);
  const huecos = (mes.getDay() + 6) % 7; // la semana empieza en lunes
  const diasDelMes = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  const hayAnterior = mes > new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const haySiguiente = mes < new Date(ultimo.getFullYear(), ultimo.getMonth(), 1);
  const horas = dia ? libres(dia) : [];

  function elegirDia(d: Date) {
    setDia(d);
    if (elegido && !mismoDia(elegido, d)) onCambio('');
  }

  return (
    <div className="calendario">
      <div className="calendario__mes">
        <p aria-live="polite">{nombreMes}</p>
        <div>
          <button type="button" className="flecha" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))} disabled={!hayAnterior} aria-label="Mes anterior">
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" className="flecha" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))} disabled={!haySiguiente} aria-label="Mes siguiente">
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      <div className="calendario__rejilla calendario__rejilla--semana" aria-hidden="true">
        {SEMANA.map((letra, i) => (
          <span key={i}>{letra}</span>
        ))}
      </div>

      <div className="calendario__rejilla" role="group" aria-label={`Días de ${nombreMes}`}>
        {Array.from({ length: huecos }, (_, i) => (
          <span key={`h${i}`} />
        ))}
        {Array.from({ length: diasDelMes }, (_, i) => {
          const d = new Date(mes.getFullYear(), mes.getMonth(), i + 1);
          const sinHorarios = d < hoy || d > ultimo || libres(d).length === 0;
          return (
            <button
              key={i}
              type="button"
              className="calendario__dia"
              disabled={sinHorarios}
              aria-pressed={mismoDia(dia, d)}
              aria-label={diaLargo(d)}
              onClick={() => elegirDia(d)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {dia && (
        <fieldset className="calendario__horas">
          <legend>
            Horarios del {diaLargo(dia)} <span className="menor">En tu hora local</span>
          </legend>
          <div className="fichas">
            {horas.map((t) => {
              const iso = t.toISOString();
              return (
                <label className="ficha" key={iso}>
                  <input type="radio" name="horario" value={iso} checked={valor === iso} onChange={() => onCambio(iso)} />
                  <span>{horaEn(t)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {elegido && (
        <p className="calendario__resumen" role="status">
          <span>
            Has elegido el <strong>{diaLargo(elegido)} a las {horaEn(elegido)}</strong>.
          </span>
          <button type="button" className="enlace" onClick={() => onCambio('')}>
            Cambiar
          </button>
        </p>
      )}
    </div>
  );
}
