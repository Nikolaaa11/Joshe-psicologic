import { esHorarioOfrecido } from './agenda';
import { ANALISTAS, ORIGENES, type Analista, type Origen } from './tipos';

export type DatosReserva = {
  nombre: string;
  contacto: string;
  telefono: string;
  motivo: string;
  horario: string;
  con: Analista | '';
  origen: Origen;
  zonaHoraria: string;
};

export type Errores = Partial<Record<keyof DatosReserva | 'consentimiento', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** El motivo es una línea: lo bastante corto para que no quepa una historia clínica. */
export const MOTIVO_MAX = 200;

function texto(v: unknown, max: number): string {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function validar(body: unknown): { datos?: DatosReserva; errores?: Errores } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const errores: Errores = {};

  const nombre = texto(b.nombre, 80);
  if (nombre.length < 2) errores.nombre = 'Escribe tu nombre.';

  const contacto = texto(b.contacto, 120).toLowerCase();
  if (!EMAIL.test(contacto)) errores.contacto = 'Revisa el correo: parece incompleto.';

  const telefono = texto(b.telefono, 30);
  if (telefono && !/^[+\d][\d\s().-]{5,}$/.test(telefono)) {
    errores.telefono = 'Escribe el número con el prefijo del país, por ejemplo +34 600 000 000.';
  }

  const motivo = texto(b.motivo, MOTIVO_MAX);
  const con = ANALISTAS.includes(b.con as Analista) ? (b.con as Analista) : '';
  const origen = ORIGENES.includes(b.origen as Origen) ? (b.origen as Origen) : 'directo';
  const zonaHoraria = texto(b.zonaHoraria, 60).replace(/[^\w/+-]/g, '');

  let horario = '';
  if (typeof b.horario === 'string' && b.horario) {
    const t = new Date(b.horario);
    if (esHorarioOfrecido(t)) horario = t.toISOString();
    else errores.horario = 'Ese horario ya no está disponible. Elige otro.';
  }

  if (b.consentimiento !== true) errores.consentimiento = 'Necesitamos tu autorización para poder escribirte.';

  if (Object.keys(errores).length) return { errores };
  return { datos: { nombre, contacto, telefono, motivo, horario, con, origen, zonaHoraria } };
}
