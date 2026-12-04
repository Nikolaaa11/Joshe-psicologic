import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { guardar, listar, nuevoId } from '@/lib/almacen';
import type { Analista, Reserva } from '@/lib/tipos';
import { MOTIVO_MAX } from '@/lib/validar';

export const runtime = 'nodejs';

/**
 * Recibe los avisos de Cal.com (reserva creada, reprogramada o cancelada) y los
 * anota en el registro, para que el panel cuente también las reservas hechas ahí.
 *
 * Cal.com firma el cuerpo con HMAC-SHA256 y lo envía en hexadecimal en la cabecera
 * x-cal-signature-256. Sin CAL_WEBHOOK_SECRET configurado, este punto rechaza todo.
 *
 * La forma exacta del cuerpo se lee con tolerancia: si Cal.com cambia un campo,
 * la reserva se anota igual con lo que se pueda leer.
 */

type Json = Record<string, unknown>;
const obj = (v: unknown): Json => (v && typeof v === 'object' ? (v as Json) : {});
const str = (v: unknown, max = 200): string => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function firmaValida(cuerpo: string, firma: string | null, secreto: string): boolean {
  if (!firma) return false;
  const esperada = crypto.createHmac('sha256', secreto).update(cuerpo).digest('hex');
  const a = Buffer.from(esperada);
  const b = Buffer.from(firma.trim().toLowerCase());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Respuesta a una pregunta del formulario de Cal.com: puede venir como texto o como { value }. */
function respuesta(responses: Json, campo: string): string {
  const r = responses[campo];
  return typeof r === 'string' ? str(r, 400) : str(obj(r).value, 400);
}

function analista(nombre: string): Analista | '' {
  const n = nombre.toLowerCase();
  if (n.includes('bautista')) return 'bautista';
  if (n.includes('nacho') || n.includes('ignacio')) return 'nacho';
  return '';
}

export async function POST(req: Request) {
  const secreto = process.env.CAL_WEBHOOK_SECRET;
  if (!secreto) return NextResponse.json({ ok: false }, { status: 503 });

  const cuerpo = await req.text();
  if (!firmaValida(cuerpo, req.headers.get('x-cal-signature-256'), secreto)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let evento: Json;
  try {
    evento = JSON.parse(cuerpo) as Json;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const tipo = str(evento.triggerEvent, 60);
  const p = obj(evento.payload);
  const uid = str(p.uid, 120) || str(p.bookingUid, 120);
  if (!uid) return NextResponse.json({ ok: true, anotada: false });

  const ahora = new Date().toISOString();
  const existente = (await listar()).find((r) => r.calUid === uid || r.calUid === str(p.rescheduleUid, 120));

  if (tipo === 'BOOKING_CANCELLED') {
    if (existente) await guardar({ ...existente, estado: 'cerrada', actualizada: ahora });
    return NextResponse.json({ ok: true });
  }

  if (tipo !== 'BOOKING_CREATED' && tipo !== 'BOOKING_RESCHEDULED') {
    return NextResponse.json({ ok: true, anotada: false });
  }

  const inicio = new Date(str(p.startTime, 40));
  const horario = Number.isNaN(inicio.getTime()) ? '' : inicio.toISOString();

  if (existente) {
    await guardar({ ...existente, calUid: uid, horario: horario || existente.horario, estado: 'agendada', actualizada: ahora });
    return NextResponse.json({ ok: true });
  }

  const asistente = obj(Array.isArray(p.attendees) ? p.attendees[0] : undefined);
  const responses = obj(p.responses);
  const nombre = str(asistente.name, 80) || respuesta(responses, 'name') || 'Sin nombre';
  const contacto = (str(asistente.email, 120) || respuesta(responses, 'email')).toLowerCase();

  const reserva: Reserva = {
    id: nuevoId(),
    creada: ahora,
    nombre,
    contacto,
    telefono: respuesta(responses, 'attendeePhoneNumber').slice(0, 30),
    motivo: (respuesta(responses, 'notes') || str(p.additionalNotes, 400)).slice(0, MOTIVO_MAX),
    horario,
    con: analista(str(obj(p.organizer).name, 80)),
    // Cal.com no informa de dónde llegó la persona: se cuenta aparte, en las visitas.
    origen: 'otro',
    zonaHoraria: str(asistente.timeZone, 60),
    consentimiento: ahora,
    estado: 'agendada',
    notas: '',
    actualizada: ahora,
    via: 'cal',
    calUid: uid,
  };
  await guardar(reserva);
  return NextResponse.json({ ok: true });
}
