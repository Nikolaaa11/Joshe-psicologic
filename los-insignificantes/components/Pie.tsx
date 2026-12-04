import Link from 'next/link';
import { sitio } from '@/lib/sitio';
import { Marca } from './Marca';

/** Pie sobre tinta: la marca en grande, como una firma. */
export function Pie() {
  return (
    <footer className="pie">
      <div className="pagina">
        <p className="pie__marca">
          <Marca className="marca marca--firma" />
        </p>
        <div className="pie__fila">
          <p className="pie__bajada">{sitio.bajada}</p>
          <ul className="pie__enlaces">
            <li>
              <a href={`https://www.instagram.com/${sitio.instagram}/`} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            {sitio.email && (
              <li>
                <a href={`mailto:${sitio.email}`}>{sitio.email}</a>
              </li>
            )}
            <li>
              <Link href="/privacidad">Aviso de privacidad</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
