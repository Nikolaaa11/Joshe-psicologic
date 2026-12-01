'use client';

import { useState } from 'react';

/**
 * Página de reservas de Google Calendar, si José Ignacio tiene una.
 * Muestra sus horas libres en tiempo real y la reserva queda en su calendario.
 * Los enlaces largos de Google se pueden incrustar; los cortos se abren aparte.
 */
export function Reservas({ url }: { url: string }) {
  const [abierto, setAbierto] = useState(false);
  const incrustable = /^https:\/\/calendar\.google\.com\/calendar\/(u\/\d+\/)?appointments\/schedules\//.test(url);

  if (!incrustable) {
    return (
      <p className="directo">
        ¿Prefieres elegir una hora ya disponible?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer">
          Reserva en mi calendario
        </a>
        .
      </p>
    );
  }

  const src = url.includes('gv=true') ? url : `${url}${url.includes('?') ? '&' : '?'}gv=true`;

  return (
    <div className="reservas">
      <p className="directo">
        ¿Prefieres elegir una hora ya disponible?{' '}
        <button type="button" className="enlace" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
          {abierto ? 'Ocultar el calendario de reservas' : 'Ver el calendario de reservas'}
        </button>
      </p>
      {abierto && <iframe className="reservas__marco" src={src} title="Calendario de reservas en Google Calendar" loading="lazy" />}
    </div>
  );
}
