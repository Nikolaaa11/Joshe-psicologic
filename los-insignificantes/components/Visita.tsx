'use client';

import { useEffect } from 'react';
import type { Origen } from '@/lib/tipos';

/** De dónde llegó esta visita. Instagram se reconoce por ?utm_source=instagram o por la página de origen. */
export function leerOrigen(): Origen {
  try {
    const guardado = sessionStorage.getItem('origen');
    if (guardado === 'instagram' || guardado === 'directo' || guardado === 'otro') return guardado;
  } catch {
    /* sin almacenamiento de sesión: se calcula cada vez */
  }
  const fuente = (new URLSearchParams(window.location.search).get('utm_source') ?? '').toLowerCase();
  const desde = document.referrer;
  let origen: Origen = 'directo';
  if (fuente === 'ig' || fuente.includes('instagram') || /instagram\.com/i.test(desde)) origen = 'instagram';
  else if (desde) {
    try {
      origen = new URL(desde).host === window.location.host ? 'directo' : 'otro';
    } catch {
      origen = 'otro';
    }
  }
  try {
    sessionStorage.setItem('origen', origen);
  } catch {
    /* nada */
  }
  return origen;
}

/**
 * Cuenta la visita una vez por sesión, pasados unos segundos (así no cuenta a quien
 * entra y se va, ni a la mayoría de los robots). No envía nada que identifique a la persona.
 */
export function Visita() {
  useEffect(() => {
    const origen = leerOrigen();
    let contada = false;
    try {
      contada = sessionStorage.getItem('visita') === '1';
    } catch {
      /* nada */
    }
    if (contada) return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem('visita', '1');
      } catch {
        /* nada */
      }
      fetch('/api/visita', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origen }),
        keepalive: true,
      }).catch(() => {});
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  return null;
}
