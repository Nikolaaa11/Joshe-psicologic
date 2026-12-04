import 'server-only';
import { diaLargo, horaEn } from './calendario';
import { sitio } from './sitio';
import type { Reserva } from './tipos';

/**
 * Correos de la agenda propia. Solo se envían si existen RESEND_API_KEY y NOTIFY_FROM
 * (un remitente del dominio propio, verificado en Resend). Sin eso, no se envía nada
 * y la reserva queda igual en el panel.
 */

export function correoConfigurado(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_FROM);
}

/** Devuelve true solo si el servicio de correo aceptó el envío. */
async function enviar(para: string[], asunto: string, texto: string): Promise<boolean> {
  const llave = process.env.RESEND_API_KEY;
  const de = process.env.NOTIFY_FROM;
  if (!llave || !de || para.length === 0) return false;
  try {
    // RESEND_API_URL existe solo para probar sin enviar correos de verdad.
    const r = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${llave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: de, to: para, subject: asunto, text: texto }),
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) console.error('Correo rechazado', r.status);
    return r.ok;
  } catch (e) {
    console.error('No se pudo enviar el correo', e instanceof Error ? e.message : e);
    return false;
  }
}

/** A la persona: acuse de recibo, con el horario en su hora local. Sin repetir el motivo. */
export async function confirmarALaPersona(r: Reserva): Promise<void> {
  const zona = r.zonaHoraria || sitio.zonaHoraria;
  let cuando = '';
  if (r.horario) {
    const t = new Date(r.horario);
    try {
      cuando = `Has elegido el ${diaLargo(t, zona)} a las ${horaEn(t, zona)} (tu hora local).\n\n`;
    } catch {
      cuando = '';
    }
  }
  await enviar(
    [r.contacto],
    'Hemos recibido tu reserva',
    `Hola, ${r.nombre.split(' ')[0]}.\n\nHemos recibido tu solicitud de primera entrevista. ${cuando}Te escribiremos nosotros, en persona, para confirmarla y enviarte el enlace de la videollamada.\n\nSi necesitas cambiar algo, responde a este correo.\n\nBautista y Nacho\nLos in/significantes\n`,
  );
}

/** A la persona, el día anterior: el horario ya confirmado, en su hora local. */
export async function recordarALaPersona(r: Reserva): Promise<boolean> {
  const zona = r.zonaHoraria || sitio.zonaHoraria;
  const t = new Date(r.horario);
  let cuando: string;
  try {
    cuando = `el ${diaLargo(t, zona)} a las ${horaEn(t, zona)} (tu hora local)`;
  } catch {
    cuando = `el ${diaLargo(t, sitio.zonaHoraria)} a las ${horaEn(t, sitio.zonaHoraria)} (hora de ${sitio.ciudad})`;
  }
  return enviar(
    [r.contacto],
    'Recordatorio de tu primera entrevista',
    `Hola, ${r.nombre.split(' ')[0]}.\n\nTe recordamos la primera entrevista: ${cuando}, por videollamada.\n\nSi necesitas cambiarla o no vas a poder, responde a este correo y lo vemos.\n\nBautista y Nacho\nLos in/significantes\n`,
  );
}

/** A Bautista y Nacho: solo el aviso. Los datos se leen en el panel. */
export async function avisarAlEquipo(): Promise<void> {
  const para = (process.env.NOTIFY_EMAIL ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  await enviar(para, 'Nueva reserva de primera entrevista', `Ha entrado una reserva nueva.\n\nPanel: ${sitio.url}/panel\n`);
}
