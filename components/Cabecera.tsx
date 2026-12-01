'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import { Marca } from './Iconos';

const secciones = [
  { id: 'motivos', texto: 'Motivos' },
  { id: 'como-trabajo', texto: 'Cómo trabajo' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'preguntas', texto: 'Preguntas' },
];

export function Cabecera() {
  const [actual, setActual] = useState('');

  // Marca en el menú la sección que se está leyendo.
  useEffect(() => {
    const nodos = secciones.map((s) => document.getElementById(s.id)).filter((n): n is HTMLElement => Boolean(n));
    if (!nodos.length) return;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nodos.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <header className="cabecera">
      <div className="cabecera__fila contenedor">
        <Link className="marca" href="/" aria-label={`${site.nombre}, ${site.descriptor.toLowerCase()}: inicio`}>
          <Marca />
          <span>{site.nombre}</span>
        </Link>
        <nav className="cabecera__nav" aria-label="Secciones">
          {secciones.map((s) => (
            <Link key={s.id} href={`/#${s.id}`} aria-current={actual === s.id ? 'true' : undefined}>
              {s.texto}
            </Link>
          ))}
          <Link href="/recursos">Recursos</Link>
        </nav>
        <Link className="btn btn--primario btn--chico" href="/#solicitud">
          <span className="solo-ancho">Pedir una primera sesión</span>
          <span className="solo-angosto">Pedir sesión</span>
        </Link>
      </div>
    </header>
  );
}
