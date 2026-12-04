export const ESTADOS = ['nueva', 'contactada', 'agendada', 'asistio', 'no_asistio', 'cerrada'] as const;
export type Estado = (typeof ESTADOS)[number];
export const ESTADO_NOMBRE: Record<Estado, string> = {
  nueva: 'Nueva',
  contactada: 'Contactada',
  agendada: 'Agendada',
  asistio: 'Asistió',
  no_asistio: 'No asistió',
  cerrada: 'Cerrada',
};

export const ANALISTAS = ['bautista', 'nacho'] as const;
export type Analista = (typeof ANALISTAS)[number];
export const ANALISTA_NOMBRE: Record<Analista, string> = { bautista: 'Bautista', nacho: 'Nacho' };

export const ORIGENES = ['instagram', 'directo', 'otro'] as const;
export type Origen = (typeof ORIGENES)[number];
export const ORIGEN_NOMBRE: Record<Origen, string> = { instagram: 'Instagram', directo: 'Directo', otro: 'Otro sitio' };

export type Reserva = {
  id: string;
  creada: string;
  nombre: string;
  /** Correo de la persona. */
  contacto: string;
  telefono: string;
  /** Una línea, opcional. El formulario pide expresamente no dar detalles clínicos. */
  motivo: string;
  /** Inicio de la entrevista elegida, en ISO (UTC). Vacío si no eligió horario. */
  horario: string;
  /** Con quién prefiere. Vacío = le da igual. */
  con: Analista | '';
  origen: Origen;
  zonaHoraria: string;
  consentimiento: string;
  estado: Estado;
  notas: string;
  actualizada: string;
  /** Por dónde entró la reserva. */
  via: 'formulario' | 'cal';
  /** Identificador de la reserva en Cal.com, cuando viene de ahí. */
  calUid?: string;
  /** Cuándo se envió el recordatorio por correo (agenda propia). */
  recordada?: string;
};

/** Una reserva ocupa su horario mientras siga en pie. */
export function ocupaHorario(r: Pick<Reserva, 'estado' | 'horario'>): boolean {
  return Boolean(r.horario) && r.estado !== 'cerrada' && r.estado !== 'no_asistio';
}
