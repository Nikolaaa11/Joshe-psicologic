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

export function IconoVideo(p: Props) {
  return (
    <Base {...p}>
      <rect x="3" y="6.5" width="12.5" height="11" rx="3" />
      <path d="M15.5 10.5 21 7.5v9l-5.5-3" />
    </Base>
  );
}

export function IconoCandado(p: Props) {
  return (
    <Base {...p}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.8" />
      <path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" />
    </Base>
  );
}

export function IconoLibro(p: Props) {
  return (
    <Base {...p}>
      <path d="M12 6.6C10 5.3 7.6 4.8 5 5.1v12.4c2.6-.3 5 .2 7 1.5 2-1.3 4.4-1.8 7-1.5V5.1c-2.6-.3-5 .2-7 1.5Z" />
      <path d="M12 6.6V19" />
    </Base>
  );
}

export function IconoPersonas(p: Props) {
  return (
    <Base {...p}>
      <circle cx="9" cy="8.2" r="3.1" />
      <path d="M3.4 19a5.6 5.6 0 0 1 11.2 0" />
      <path d="M16.2 5.4a3.1 3.1 0 0 1 0 5.6" />
      <path d="M17.6 13.7a5.6 5.6 0 0 1 3 5.3" />
    </Base>
  );
}

export function IconoPalabra(p: Props) {
  return (
    <Base {...p}>
      <path d="M5.5 5h13A2.5 2.5 0 0 1 21 7.5v7a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 3.4V17h-2A2.5 2.5 0 0 1 3 14.5v-7A2.5 2.5 0 0 1 5.5 5Z" />
    </Base>
  );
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
