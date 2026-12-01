import {
  CONTACTOS,
  HORARIOS,
  ORIGENES,
  PARA_QUIEN,
  TEMAS,
  type Contacto,
  type Horario,
  type Origen,
  type ParaQuien,
  type Tema,
} from './tipos';

export type DatosFormulario = {
  nombre: string;
  email: string;
  telefono: string;
  paraQuien: ParaQuien;
  horarios: Horario[];
  contacto: Contacto;
  temas: Tema[];
  propuesta: string;
  motivo: string;
  origen: Origen | '';
  ref: string;
  zonaHoraria: string;
};

export type Errores = Partial<Record<keyof DatosFormulario | 'consentimiento', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function texto(v: unknown, max: number): string {
  if (typeof v !== 'string') return '';
  // Sin caracteres de control; los saltos de línea se conservan.
  return v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
}

export function validar(body: unknown): { datos?: DatosFormulario; errores?: Errores } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const errores: Errores = {};

  const nombre = texto(b.nombre, 80);
  if (nombre.length < 2) errores.nombre = 'Escribe tu nombre.';

  const email = texto(b.email, 120).toLowerCase();
  if (!EMAIL.test(email)) errores.email = 'Revisa el correo: parece incompleto.';

  const telefono = texto(b.telefono, 30);
  if (telefono && !/^[+\d][\d\s().-]{5,}$/.test(telefono)) {
    errores.telefono = 'Escribe el número con código de país, por ejemplo +56 9 1234 5678.';
  }

  const paraQuien = PARA_QUIEN.includes(b.paraQuien as ParaQuien) ? (b.paraQuien as ParaQuien) : 'adulto';

  const horarios = Array.isArray(b.horarios)
    ? HORARIOS.filter((h) => (b.horarios as unknown[]).includes(h))
    : [];

  const contacto = CONTACTOS.includes(b.contacto as Contacto) ? (b.contacto as Contacto) : 'email';
  if (contacto === 'whatsapp' && !telefono) {
    errores.telefono = 'Para escribirte por WhatsApp necesito tu número.';
  }

  const temas = Array.isArray(b.temas) ? TEMAS.filter((t) => (b.temas as unknown[]).includes(t)) : [];
  // La hora propuesta es opcional: si no es una fecha futura razonable, se descarta sin error.
  let propuesta = '';
  if (typeof b.propuesta === 'string' && b.propuesta) {
    const t = Date.parse(b.propuesta);
    const ahora = Date.now();
    if (Number.isFinite(t) && t > ahora && t < ahora + 120 * 24 * 60 * 60 * 1000) {
      propuesta = new Date(t).toISOString();
    }
  }

  const motivo = texto(b.motivo, 800);
  const origen = ORIGENES.includes(b.origen as Origen) ? (b.origen as Origen) : '';
  const ref = texto(b.ref, 60).replace(/[^\w.-]/g, '');
  const zonaHoraria = texto(b.zonaHoraria, 60).replace(/[^\w/+-]/g, '');

  if (b.consentimiento !== true) {
    errores.consentimiento = 'Necesito tu autorización para poder contactarte.';
  }

  if (Object.keys(errores).length) return { errores };
  return {
    datos: { nombre, email, telefono, paraQuien, horarios, contacto, temas, propuesta, motivo, origen, ref, zonaHoraria },
  };
}
