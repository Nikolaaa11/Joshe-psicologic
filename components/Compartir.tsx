'use client';

import { useState } from 'react';

const TEXTO = 'Te comparto la página de un psicólogo que atiende online, por si te sirve:';

/** `url` llega desde el servidor, que es quien conoce la dirección pública del sitio. */
export function Compartir({ url }: { url: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      window.prompt('Copia este enlace:', url);
    }
  }

  return (
    <div className="compartir__acciones">
      <a
        className="btn btn--claro"
        href={`https://wa.me/?text=${encodeURIComponent(`${TEXTO} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enviar por WhatsApp
      </a>
      <button className="btn btn--claro" type="button" onClick={copiar}>
        {copiado ? 'Enlace copiado' : 'Copiar enlace'}
      </button>
    </div>
  );
}
