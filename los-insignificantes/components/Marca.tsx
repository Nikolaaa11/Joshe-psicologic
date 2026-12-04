/**
 * La marca escrita: «los insignificantes», en una sola palabra, con el «in» en óxido.
 * Los lectores de pantalla leen el nombre entero, sin cortes.
 */
export function Marca({ className = 'marca' }: { className?: string }) {
  return (
    <span className={className}>
      <span className="sr">Los insignificantes</span>
      <span aria-hidden="true">
        los <span className="marca__in">in</span>significantes
      </span>
    </span>
  );
}

/** La palabra «insignificante» con el mismo gesto de la marca, para usarla dentro de una frase. */
export function Insignificante({ plural = false }: { plural?: boolean }) {
  return (
    <span className="juego">
      <span className="juego__in">in</span>significante{plural ? 's' : ''}
    </span>
  );
}
