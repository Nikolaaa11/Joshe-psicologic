import Link from 'next/link';
import { Marca } from '@/components/Marca';

export default function NoEncontrada() {
  return (
    <>
      <header className="cabecera">
        <div className="pagina cabecera__fila">
          <Link href="/" className="cabecera__marca">
            <Marca />
          </Link>
        </div>
      </header>
      <main id="contenido" className="pagina legal">
        <h1>Esta página no existe</h1>
        <p className="ensayo">Puede que el enlace esté incompleto. Un olvido, quizá.</p>
        <p style={{ marginTop: '2rem' }}>
          <Link className="boton" href="/">
            Volver al inicio
          </Link>
        </p>
      </main>
    </>
  );
}
