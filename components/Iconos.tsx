import Image from 'next/image';
import retrato from '@/assets/jose.jpg';

/** Iconos propios, trazo fino y extremos redondeados. Todos heredan el color del texto. */

type Props = { className?: string };

function Base({ children, className }: Props & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** La marca del sitio es su retrato, en círculo. Decorativo: el nombre va siempre al lado. */
export function Marca({ lado = 32 }: { lado?: number }) {
  return <Image className="retrato" src={retrato} alt="" width={lado} height={lado} sizes={`${lado}px`} />;
}

export function IconoCheck(p: Props) {
  return (
    <Base {...p}>
      <path d="m5.5 12.6 4.2 4.2L18.5 7.6" />
    </Base>
  );
}

export function IconoAnterior(p: Props) {
  return (
    <Base {...p}>
      <path d="m14.5 6-6 6 6 6" />
    </Base>
  );
}

export function IconoSiguiente(p: Props) {
  return (
    <Base {...p}>
      <path d="m9.5 6 6 6-6 6" />
    </Base>
  );
}
