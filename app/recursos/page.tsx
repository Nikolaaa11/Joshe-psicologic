import type { Metadata } from 'next';
import Link from 'next/link';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';
import { recursos } from '@/lib/recursos';

export const metadata: Metadata = {
  title: 'Recursos',
  description: 'Textos breves sobre terapia: cuándo pedir ayuda, cómo es una primera sesión online y cómo se trabaja.',
  alternates: { canonical: '/recursos' },
};

export default function Recursos() {
  return (
    <>
      <Cabecera solida />
      <main id="contenido" className="interior">
        <div className="contenedor">
          <div className="interior__cuerpo">
            <h1>Recursos</h1>
            <p className="entrada">Textos breves para quien está pensando en empezar terapia.</p>
          </div>
          <ul className="indice">
            {recursos.map((r) => (
              <li key={r.slug}>
                <Link href={`/recursos/${r.slug}`}>
                  <span className="indice__titulo">{r.titulo}</span>
                  <span className="indice__resumen">{r.resumen}</span>
                  <span className="nota">{r.minutos} minutos de lectura</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Pie />
    </>
  );
}
