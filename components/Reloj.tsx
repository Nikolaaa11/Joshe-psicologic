'use client';

import { useEffect, useState } from 'react';
import { horaEn } from '@/lib/calendario';
import { site } from '@/lib/site';

/** Las dos horas de la consulta: Barcelona, desde donde se atiende, y Chile. */
export function Relojes({ className = 'relojes' }: { className?: string }) {
  const [ahora, setAhora] = useState<Date | null>(null);

  useEffect(() => {
    setAhora(new Date());
    const t = setInterval(() => setAhora(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);

  return (
    <dl className={className}>
      <div>
        <dt>{site.ciudad}</dt>
        <dd>{ahora ? horaEn(ahora, site.zonaHoraria) : '--:--'}</dd>
      </div>
      <div>
        <dt>Chile</dt>
        <dd>{ahora ? horaEn(ahora, site.zonaChile) : '--:--'}</dd>
      </div>
    </dl>
  );
}
