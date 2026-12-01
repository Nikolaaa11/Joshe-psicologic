export const ESTADOS = ['nueva', 'contactada', 'agendada', 'en_proceso', 'cerrada'] as const;
export type Estado = (typeof ESTADOS)[number];

export const ESTADO_NOMBRE: Record<Estado, string> = {
  nueva: 'Nueva',
  contactada: 'Contactada',
  agendada: 'Agendada',
  en_proceso: 'En proceso',
  cerrada: 'Cerrada',
};

export const PARA_QUIEN = ['adulto', 'adolescente'] as const;
export type ParaQuien = (typeof PARA_QUIEN)[number];
export const PARA_QUIEN_NOMBRE: Record<ParaQuien, string> = {
  adulto: 'Para sí mismo/a',
  adolescente: 'Para un/a adolescente a su cargo',
};

export const HORARIOS = ['manana', 'tarde', 'noche'] as const;
export type Horario = (typeof HORARIOS)[number];
export const HORARIO_NOMBRE: Record<Horario, string> = {
  manana: 'Mañana',
  tarde: 'Tarde',
  noche: 'Noche',
};

export const CONTACTOS = ['email', 'whatsapp'] as const;
export type Contacto = (typeof CONTACTOS)[number];

export const ORIGENES = ['recomendacion', 'buscador', 'redes', 'otro'] as const;
export type Origen = (typeof ORIGENES)[number];
export const ORIGEN_NOMBRE: Record<Origen, string> = {
  recomendacion: 'Recomendación',
  buscador: 'Buscador',
  redes: 'Redes sociales',
  otro: 'Otro',
};

export const TEMAS = ['ansiedad', 'animo', 'trauma', 'identidad', 'relaciones', 'adolescencia', 'no_se'] as const;
export type Tema = (typeof TEMAS)[number];
export const TEMA_NOMBRE: Record<Tema, string> = {
  ansiedad: 'Ansiedad',
  animo: 'Ánimo bajo',
  trauma: 'Algo que pasó',
  identidad: 'Identidad',
  relaciones: 'Relaciones',
  adolescencia: 'Adolescencia',
  no_se: 'No lo tengo claro',
};

export type Inscripcion = {
  id: string;
  creada: string;
  nombre: string;
  email: string;
  telefono: string;
  paraQuien: ParaQuien;
  horarios: Horario[];
  contacto: Contacto;
  /** Temas marcados en el formulario. Las solicitudes antiguas pueden no tenerlo. */
  temas?: Tema[];
  /** Día y hora propuestos en el calendario, en ISO (UTC). Vacío si no propuso. */
  propuesta?: string;
  motivo: string;
  origen: Origen | '';
  /** Código del enlace de recomendación (?ref=) con el que llegó. */
  ref: string;
  zonaHoraria: string;
  consentimiento: string;
  estado: Estado;
  notas: string;
  actualizada: string;
};
