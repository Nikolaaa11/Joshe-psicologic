/**
 * La marca escrita: «los insignificantes», en una sola palabra, con el «in» en rojo.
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

/**
 * El círculo de bolígrafo alrededor del «in»: un trazo a mano alzada que no llega a cerrarse
 * y se pasa un poco, como cuando se rodea una palabra en un cuaderno.
 */
export function Circulo() {
  return (
    <svg className="circulo" viewBox="0 0 200 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        pathLength={1}
        d="M150 22C116 3 54 10 24 48C2 76 6 133 42 158C86 188 160 177 186 133C204 101 192 48 158 27C132 11 96 11 70 21"
      />
    </svg>
  );
}

/** La palabra «insignificante» con el mismo gesto de la marca, para usarla dentro de una frase. */
export function Insignificante({ plural = false, marcado = false }: { plural?: boolean; marcado?: boolean }) {
  return (
    <span className="juego">
      <span className={marcado ? 'juego__in juego__in--marcado' : 'juego__in'}>
        in
        {marcado && <Circulo />}
      </span>
      significante{plural ? 's' : ''}
    </span>
  );
}
