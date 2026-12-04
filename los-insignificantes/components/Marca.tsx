/**
 * La marca escrita: "los in/significantes".
 * El logotipo definitivo lo hará el diseñador; mientras tanto, el juego tipográfico del brief.
 */
export function Marca({ className = 'marca' }: { className?: string }) {
  return (
    <span className={className} aria-label="Los insignificantes">
      <span aria-hidden="true">
        los <span className="marca__in">in</span>
        <span className="marca__barra">/</span>significantes
      </span>
    </span>
  );
}
