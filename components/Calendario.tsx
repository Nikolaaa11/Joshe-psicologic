'use client';

import { useMemo, useState } from 'react';
import { diaLargo, horaEn, horaNumero } from '@/lib/calendario';
import { site } from '@/lib/site';
import { IconoAnterior, IconoSiguiente } from './Iconos';

const SEMANA = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

function medianoche(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function mismoDia(a: Date | null, b: Date): boolean {
  return !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/**
 * Calendario para proponer día y hora de la primera sesión.
 * Las horas se muestran en la hora local de quien visita y solo se ofrecen
 * las que caen dentro del horario de atención en Barcelona.
 * `valor` es un instante en ISO; cadena vacía si todavía no se eligió.
 */
export function Calendario({ valor, onCambio }: { valor: string; onCambio: (iso: string) => void }) {
  const elegido = valor ? new Date(valor) : null;

  const { primero, ultimo, hoy } = useMemo(() => {
    const h = medianoche(new Date());
    return {
      hoy: h,
      primero: new Date(h.getFullYear(), h.getMonth(), h.getDate() + 1),
      ultimo: new Date(h.getFullYear(), h.getMonth(), h.getDate() + site.agenda.dias),
    };
  }, []);

  const [dia, setDia] = useState<Date | null>(() => (elegido ? medianoche(elegido) : null));
  const [mes, setMes] = useState(() => {
    const base = elegido ?? primero;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const nombreMes = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(mes);
  const huecos = (mes.getDay() + 6) % 7; // la semana empieza en lunes
  const diasDelMes = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  const hayAnterior = mes > new Date(primero.getFullYear(), primero.getMonth(), 1);
  const haySiguiente = mes < new Date(ultimo.getFullYear(), ultimo.getMonth(), 1);

  const horas = useMemo(() => {
    if (!dia) return [];
    const lista: Date[] = [];
    for (let h = 7; h <= 22; h++) {
      const t = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate(), h, 0);
      const enBarcelona = horaNumero(t, site.zonaHoraria);
      if (enBarcelona >= site.agenda.desde && enBarcelona < site.agenda.hasta) lista.push(t);
    }
    return lista;
  }, [dia]);

  function elegirDia(d: Date) {
    setDia(d);
    if (elegido && !mismoDia(elegido, d)) onCambio('');
  }

  function cambiarMes(paso: 1 | -1) {
    setMes(new Date(mes.getFullYear(), mes.getMonth() + paso, 1));
  }

  return (
    <div className="calendario">
      <div className="calendario__mes">
        <p aria-live="polite">{nombreMes}</p>
        <div className="calendario__flechas">
          <button type="button" className="redondo redondo--chico" onClick={() => cambiarMes(-1)} disabled={!hayAnterior} aria-label="Mes anterior">
            <IconoAnterior />
          </button>
          <button type="button" className="redondo redondo--chico" onClick={() => cambiarMes(1)} disabled={!haySiguiente} aria-label="Mes siguiente">
            <IconoSiguiente />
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
          const fuera = d < primero || d > ultimo;
          return (
            <button
              key={i}
              type="button"
              className="calendario__dia"
              disabled={fuera}
              aria-pressed={mismoDia(dia, d)}
              aria-label={diaLargo(d)}
              data-hoy={mismoDia(hoy, d) ? '' : undefined}
              onClick={() => elegirDia(d)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {dia && (
        <fieldset className="campo calendario__horas">
          <legend>
            Horas para el {diaLargo(dia)} <span className="suave">En tu hora local</span>
          </legend>
          {horas.length > 0 ? (
            <div className="fichas">
              {horas.map((t) => {
                const iso = t.toISOString();
                return (
                  <label className="ficha" key={iso}>
                    <input type="radio" name="propuesta" value={iso} checked={valor === iso} onChange={() => onCambio(iso)} />
                    <span>{horaEn(t)}</span>
                  </label>
                );
              })}
            </div>
          ) : (
            <p className="campo__ayuda">Ese día no hay horas que coincidan con el horario de atención. Prueba con otro.</p>
          )}
        </fieldset>
      )}

      {elegido && (
        <p className="calendario__resumen" role="status">
          <span>
            Propones el <strong>{diaLargo(elegido)} a las {horaEn(elegido)}</strong>. En {site.ciudad} serán las{' '}
            {horaEn(elegido, site.zonaHoraria)}.
          </span>
          <button type="button" className="enlace" onClick={() => onCambio('')}>
            Quitar
          </button>
        </p>
      )}
    </div>
  );
}
