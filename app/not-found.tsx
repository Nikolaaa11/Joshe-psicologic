import Link from 'next/link';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';

export default function NoEncontrada() {
  return (
    <>
      <Cabecera solida />
      <main id="contenido" className="interior">
        <div className="contenedor">
          <div className="interior__cuerpo">
            <h1>Esta página no existe</h1>
            <p className="entrada">Puede que el enlace esté incompleto o que la página haya cambiado de lugar.</p>
            <div className="cierre">
              <Link className="btn btn--luz" href="/">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Pie />
    </>
  );
}
