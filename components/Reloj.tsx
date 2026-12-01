'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

function hora(fecha: Date, zona?: string): string {
  return new Intl.DateTimeFormat('es', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: zona,
  }).format(fecha);
}

function useAhora(): { ahora: Date | null; zonaLocal: string } {
  const [ahora, setAhora] = useState<Date | null>(null);
  const [zonaLocal, setZonaLocal] = useState('');

  useEffect(() => {
    setAhora(new Date());
    try {
      setZonaLocal(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
    } catch {
      /* navegador sin soporte: se muestra solo Barcelona */
    }
    const t = setInterval(() => setAhora(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);

  return { ahora, zonaLocal };
}

/** Una línea bajo la portada: la hora de allá y la de quien visita. */
export function RelojLinea() {
  const { ahora, zonaLocal } = useAhora();

  if (!ahora) {
    return <p className="reloj-linea">Las horas se coordinan según tu zona horaria.</p>;
  }
  const alla = hora(ahora, site.zonaHoraria);
  const aqui = hora(ahora);
  const mismaHora = alla === aqui || !zonaLocal;

  return (
    <p className="reloj-linea">
      En {site.ciudad} son las <time>{alla}</time>.{' '}
      {mismaHora ? 'Igual que donde estás tú.' : <>Donde estás tú, las <time>{aqui}</time>.</>}
    </p>
  );
}

/** Los dos relojes, grandes, en la sección de terapia online. */
export function RelojDoble() {
  const { ahora, zonaLocal } = useAhora();
  const lugar = zonaLocal ? zonaLocal.split('/').pop()!.replace(/_/g, ' ') : '';

  return (
    <dl className="relojes" aria-live="off">
      <div>
        <dt>{site.ciudad}</dt>
        <dd>{ahora ? hora(ahora, site.zonaHoraria) : '--:--'}</dd>
      </div>
      <div>
        <dt>Donde estás tú{lugar ? ` (${lugar})` : ''}</dt>
        <dd>{ahora ? hora(ahora) : '--:--'}</dd>
      </div>
    </dl>
  );
}
