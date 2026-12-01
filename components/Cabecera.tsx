'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

const enlaces = [
  { href: '/#motivos', texto: 'Motivos de consulta' },
  { href: '/#como-trabajo', texto: 'Cómo trabajo' },
  { href: '/#sobre-mi', texto: 'Sobre mí' },
  { href: '/#preguntas', texto: 'Preguntas' },
  { href: '/recursos', texto: 'Recursos' },
];

/** `solida`: para páginas interiores, donde no hay portada oscura detrás. */
export function Cabecera({ solida = false }: { solida?: boolean }) {
  const [bajada, setBajada] = useState(false);

  useEffect(() => {
    const alMover = () => setBajada(window.scrollY > 24);
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, []);

  return (
    <header className="cabecera" data-solida={solida || bajada ? '' : undefined}>
      <div className="cabecera__fila contenedor">
        <Link className="marca" href="/" aria-label={`${site.nombre}, ${site.descriptor.toLowerCase()}: inicio`}>
          <span className="marca__nombre">{site.nombre}</span>
          <span className="marca__oficio">{site.descriptor}</span>
        </Link>
        <nav className="cabecera__nav" aria-label="Secciones">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href}>
              {e.texto}
            </Link>
          ))}
        </nav>
        <Link className="btn btn--luz btn--compacto" href="/#solicitud">
          <span className="solo-ancho">Pedir una primera sesión</span>
          <span className="solo-angosto">Pedir sesión</span>
        </Link>
      </div>
    </header>
  );
}
