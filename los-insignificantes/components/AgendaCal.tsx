'use client';

import Cal, { getCalApi } from '@calcom/embed-react';
import { useEffect, useState } from 'react';
import { ANALISTAS, ANALISTA_NOMBRE, type Analista } from '@/lib/tipos';
import { leerOrigen } from './Visita';

/**
 * Agenda de Cal.com incrustada: muestra la disponibilidad real de cada uno, ya
 * sincronizada con su calendario, y Cal.com envía la confirmación y los recordatorios.
 * Si los dos tienen enlace, se abre uno al azar para repartir las reservas, y la
 * persona puede cambiar.
 */
export function AgendaCal({ enlaces }: { enlaces: Record<Analista, string> }) {
  const disponibles = ANALISTAS.filter((a) => enlaces[a]);
  const [quien, setQuien] = useState<Analista>(disponibles[0]);
  const [origen, setOrigen] = useState('');
  const [reservada, setReservada] = useState(false);

  useEffect(() => {
    setOrigen(leerOrigen());
    if (disponibles.length > 1) setQuien(disponibles[Math.floor(Math.random() * disponibles.length)]);
    // Solo al montar: la elección al azar no debe repetirse.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let vigente = true;
    (async () => {
      // El tipo exacto de la API de Cal.com no viene con el paquete: se usa tal cual la documentan.
      const cal = (await getCalApi({ namespace: quien })) as unknown as (accion: string, datos: unknown) => void;
      if (!vigente) return;
      cal('ui', {
        theme: 'light',
        layout: 'month_view',
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { 'cal-brand': '#1C1B19' }, dark: { 'cal-brand': '#F2EDE4' } },
      });
      const lista = () => setReservada(true);
      cal('on', { action: 'bookingSuccessfulV2', callback: lista });
      cal('on', { action: 'bookingSuccessful', callback: lista });
    })().catch(() => {});
    return () => {
      vigente = false;
    };
  }, [quien]);

  return (
    <div className="hoja hoja--cal">
      {disponibles.length > 1 && (
        <fieldset className="bloque">
          <legend>¿Con quién?</legend>
          <div className="fichas">
            {disponibles.map((a) => (
              <label className="ficha" key={a}>
                <input type="radio" name="con" value={a} checked={quien === a} onChange={() => setQuien(a)} />
                <span>Con {ANALISTA_NOMBRE[a]}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {reservada && (
        <p className="calendario__resumen" role="status">
          Reserva hecha. Te llegará la confirmación por correo y te escribiremos nosotros antes de la entrevista.
        </p>
      )}

      <Cal
        key={quien}
        namespace={quien}
        calLink={enlaces[quien]}
        config={{ layout: 'month_view', theme: 'light', ...(origen ? { utm_source: origen } : {}) }}
        className="cal-marco"
        aria-label={`Agenda de ${ANALISTA_NOMBRE[quien]}`}
      />
    </div>
  );
}
