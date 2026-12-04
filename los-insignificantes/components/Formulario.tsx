'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { diaLargo, horaEn } from '@/lib/calendario';
import { ANALISTAS, ANALISTA_NOMBRE, type Analista } from '@/lib/tipos';
import { MOTIVO_MAX } from '@/lib/validar';
import { Calendario } from './Calendario';
import { leerOrigen } from './Visita';

type Fase = 'llenando' | 'enviando' | 'enviada';
type Errores = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Agenda propia: elegir horario y dejar lo mínimo para que podamos escribir. */
export function Formulario() {
  const [fase, setFase] = useState<Fase>('llenando');
  const [horario, setHorario] = useState('');
  const [con, setCon] = useState<Analista | ''>('');
  const [motivo, setMotivo] = useState('');
  const [ocupados, setOcupados] = useState<ReadonlySet<string>>(new Set());
  const [errores, setErrores] = useState<Errores>({});
  const [fallo, setFallo] = useState('');
  const [hecho, setHecho] = useState({ nombre: '', contacto: '' });

  const inicio = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

  async function cargarOcupados() {
    try {
      const r = await fetch('/api/disponibilidad', { cache: 'no-store' });
      const res = (await r.json()) as { ocupados?: string[] };
      setOcupados(new Set(res.ocupados ?? []));
    } catch {
      /* sin conexión: el servidor vuelve a comprobar el horario al enviar */
    }
  }

  useEffect(() => {
    inicio.current = Date.now();
    cargarOcupados();
  }, []);

  useEffect(() => {
    if (fase === 'enviada') titulo.current?.focus();
  }, [fase]);

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (fase === 'enviando') return;
    const f = new FormData(ev.currentTarget);
    const datos = {
      nombre: String(f.get('nombre') ?? '').trim(),
      contacto: String(f.get('contacto') ?? '').trim(),
      telefono: String(f.get('telefono') ?? '').trim(),
      motivo: motivo.trim(),
      horario,
      con,
      consentimiento: f.get('consentimiento') === 'on',
      origen: leerOrigen(),
      zonaHoraria: (() => {
        try {
          return Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
        } catch {
          return '';
        }
      })(),
      sitio_web: String(f.get('sitio_web') ?? ''),
      ms: Date.now() - inicio.current,
    };

    const e: Errores = {};
    if (datos.nombre.length < 2) e.nombre = 'Escribe tu nombre.';
    if (!EMAIL.test(datos.contacto)) e.contacto = 'Revisa el correo: parece incompleto.';
    if (!datos.consentimiento) e.consentimiento = 'Necesitamos tu autorización para poder escribirte.';
    setErrores(e);
    setFallo('');
    if (Object.keys(e).length) {
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }

    setFase('enviando');
    try {
      const r = await fetch('/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      const res = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string; errores?: Errores };
      if (r.ok && res.ok) {
        setHecho({ nombre: datos.nombre.split(' ')[0], contacto: datos.contacto });
        setFase('enviada');
        return;
      }
      if (res.errores) setErrores(res.errores);
      if (res.errores?.horario) {
        setHorario('');
        await cargarOcupados();
      }
      setFallo(res.mensaje ?? 'No se ha podido enviar. Inténtalo de nuevo.');
    } catch {
      setFallo('No hay conexión con el servidor. Revisa tu conexión e inténtalo de nuevo.');
    }
    setFase('llenando');
  }

  if (fase === 'enviada') {
    const t = horario ? new Date(horario) : null;
    return (
      <div className="hoja hoja--hecho" role="status">
        <h3 ref={titulo} tabIndex={-1}>
          Reserva enviada
        </h3>
        {t ? (
          <p>
            Gracias, {hecho.nombre}. Ha quedado reservado el {diaLargo(t)} a las {horaEn(t)}, en tu hora local.
          </p>
        ) : (
          <p>Gracias, {hecho.nombre}. Hemos recibido tu solicitud.</p>
        )}
        <p>Te escribiremos nosotros a {hecho.contacto} para confirmarlo y enviarte el enlace de la videollamada.</p>
      </div>
    );
  }

  const err = (campo: string) =>
    errores[campo] ? (
      <p className="campo__error" id={`error-${campo}`}>
        {errores[campo]}
      </p>
    ) : null;
  const aria = (campo: string) =>
    errores[campo] ? { 'aria-invalid': true as const, 'aria-describedby': `error-${campo}` } : {};

  return (
    <form ref={form} className="hoja" onSubmit={enviar} noValidate>
      <div className="bloque">
        <h3 className="paso">
          <span className="paso__n" aria-hidden="true">1</span>
          Elige un horario
        </h3>
        <p className="menor">Si ninguno te viene bien, déjanos tus datos de todos modos y lo coordinamos por mensaje.</p>
        <Calendario valor={horario} ocupados={ocupados} onCambio={setHorario} />
        {err('horario')}
      </div>

      <fieldset className="bloque">
        <legend className="paso">
          <span className="paso__n" aria-hidden="true">2</span>
          ¿Con quién?
        </legend>
        <div className="fichas">
          <label className="ficha">
            <input type="radio" name="con" value="" checked={con === ''} onChange={() => setCon('')} />
            <span>Me da igual</span>
          </label>
          {ANALISTAS.map((a) => (
            <label className="ficha" key={a}>
              <input type="radio" name="con" value={a} checked={con === a} onChange={() => setCon(a)} />
              <span>Con {ANALISTA_NOMBRE[a]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="bloque bloque--datos">
        <h3 className="paso">
          <span className="paso__n" aria-hidden="true">3</span>
          Tus datos
        </h3>
        <div className="campo">
          <label htmlFor="r-nombre">Tu nombre</label>
          <input id="r-nombre" name="nombre" type="text" autoComplete="name" maxLength={80} required {...aria('nombre')} />
          {err('nombre')}
        </div>
        <div className="campo">
          <label htmlFor="r-contacto">Correo</label>
          <input id="r-contacto" name="contacto" type="email" autoComplete="email" inputMode="email" maxLength={120} required {...aria('contacto')} />
          {err('contacto')}
        </div>
        <div className="campo">
          <label htmlFor="r-telefono">
            WhatsApp <span className="menor">Opcional</span>
          </label>
          <input id="r-telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} {...aria('telefono')} />
          {err('telefono')}
        </div>
        <div className="campo">
          <label htmlFor="r-motivo">
            Qué te trae, en una línea <span className="menor">Opcional</span>
          </label>
          <input
            id="r-motivo"
            name="motivo"
            type="text"
            maxLength={MOTIVO_MAX}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            aria-describedby="ayuda-motivo"
          />
          <p className="menor" id="ayuda-motivo">
            Sin detalles. No hace falta contar nada por escrito: para eso está la entrevista.
          </p>
        </div>
      </div>

      {/* Campo trampa para robots: las personas no lo ven ni lo alcanzan con el teclado. */}
      <div className="trampa" aria-hidden="true">
        <label htmlFor="r-sitio">No rellenes este campo</label>
        <input id="r-sitio" name="sitio_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="bloque">
        <label className="acepto">
          <input type="checkbox" name="consentimiento" required {...aria('consentimiento')} />
          <span>
            Acepto que Bautista y Nacho usen estos datos para escribirme y coordinar la entrevista, como explica el{' '}
            <Link href="/privacidad">aviso de privacidad</Link>.
          </span>
        </label>
        {err('consentimiento')}
      </div>

      {fallo && (
        <p className="aviso-error" role="alert">
          {fallo}
        </p>
      )}

      <button className="boton boton--ancho" type="submit" disabled={fase === 'enviando'}>
        {fase === 'enviando' ? 'Enviando reserva' : 'Enviar reserva'}
      </button>
    </form>
  );
}
