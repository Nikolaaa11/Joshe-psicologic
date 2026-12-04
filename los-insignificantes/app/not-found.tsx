import Link from 'next/link';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';

export default function NoEncontrada() {
  return (
    <>
      <Cabecera />
      <main id="contenido" className="pagina legal legal--error">
        <h1>Esta página no existe</h1>
        <p className="lede">Puede que el enlace esté incompleto. Un olvido, quizá.</p>
        <p>
          <Link className="boton" href="/">
            Volver al inicio
          </Link>
        </p>
      </main>
      <Pie />
    </>
  );
}
