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

function useAhora(): { ahora: Date | null; lugar: string } {
  const [ahora, setAhora] = useState<Date | null>(null);
  const [lugar, setLugar] = useState('');

  useEffect(() => {
    setAhora(new Date());
    try {
      const zona = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
      setLugar(zona ? zona.split('/').pop()!.replace(/_/g, ' ') : '');
    } catch {
      /* navegador sin soporte: se muestra solo Barcelona */
    }
    const t = setInterval(() => setAhora(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);

  return { ahora, lugar };
}

/** Las dos horas: la de la consulta y la de quien visita. Las sesiones cruzan husos horarios. */
export function Relojes({ className = 'relojes' }: { className?: string }) {
  const { ahora, lugar } = useAhora();

  return (
    <dl className={className}>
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
