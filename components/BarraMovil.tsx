'use client';

import { useEffect, useState } from 'react';

/**
 * Barra fija en el móvil con la acción principal. Aparece al dejar atrás la
 * portada y se esconde cuando el formulario ya está en pantalla.
 */
export function BarraMovil({ whatsapp }: { whatsapp: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const destino = document.getElementById('solicitud');
    let enSolicitud = false;
    const calcular = () => setVisible(window.scrollY > 560 && !enSolicitud);
    const io = destino
      ? new IntersectionObserver(
          ([e]) => {
            enSolicitud = e.isIntersecting;
            calcular();
          },
          { threshold: 0.02 },
        )
      : null;
    if (destino && io) io.observe(destino);
    calcular();
    window.addEventListener('scroll', calcular, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', calcular);
    };
  }, []);

  return (
    <div className="barra" data-visible={visible ? '' : undefined} inert={!visible}>
      <a className="btn btn--primario" href="#solicitud">
        Pedir una primera sesión
      </a>
      {whatsapp && (
        <a className="btn btn--suave" href={whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      )}
    </div>
  );
}
