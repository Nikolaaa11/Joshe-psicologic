import Link from 'next/link';
import { Marca } from './Marca';

/** Cabecera fija. Fuera de la portada, los enlaces vuelven a la portada. */
export function Cabecera({ enPortada = false }: { enPortada?: boolean }) {
  const a = enPortada ? '' : '/';
  return (
    <header className="cabecera">
      <div className="pagina cabecera__fila">
        <Link href="/" className="cabecera__marca" aria-label="Los insignificantes, inicio">
          <Marca />
        </Link>
        <nav className="cabecera__nav" aria-label="Principal">
          <Link className="cabecera__enlace" href={`${a}#como-trabajamos`}>
            Cómo trabajamos
          </Link>
          <Link className="cabecera__enlace" href={`${a}#quienes-somos`}>
            Quiénes somos
          </Link>
          <Link className="boton boton--chico" href={`${a}#reservar`}>
            Reservar
          </Link>
        </nav>
      </div>
    </header>
  );
}
