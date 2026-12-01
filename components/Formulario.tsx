'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

type Fase = 'inicial' | 'enviando' | 'enviada';
type Errores = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Formulario() {
  const [fase, setFase] = useState<Fase>('inicial');
  const [errores, setErrores] = useState<Errores>({});
  const [fallo, setFallo] = useState('');
  const [contacto, setContacto] = useState<'email' | 'whatsapp'>('email');
  const [zona, setZona] = useState('');
  const [resumen, setResumen] = useState({ nombre: '', destino: '', porCorreo: true });

  const inicio = useRef(0);
  const recomendacion = useRef('');
  const formRef = useRef<HTMLFormElement>(null);
  const hechoRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    inicio.current = Date.now();
    try {
      setZona(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
    } catch {
      /* sin zona horaria: el campo viaja vacío */
    }
    const p = new URLSearchParams(window.location.search);
    const r = p.get('ref') ?? p.get('utm_source') ?? '';
    try {
      if (r) sessionStorage.setItem('ref', r);
      recomendacion.current = r || sessionStorage.getItem('ref') || '';
    } catch {
      recomendacion.current = r;
    }
  }, []);

  useEffect(() => {
    if (fase === 'enviada') hechoRef.current?.focus();
  }, [fase]);

  function enfocarPrimerError(e: Errores) {
    const primero = Object.keys(e)[0];
    if (!primero) return;
    const campo = formRef.current?.querySelector<HTMLElement>(`[name="${primero}"]`);
    campo?.focus();
  }

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (fase === 'enviando') return;
    const f = new FormData(ev.currentTarget);
    const datos = {
      nombre: String(f.get('nombre') ?? '').trim(),
      email: String(f.get('email') ?? '').trim(),
      telefono: String(f.get('telefono') ?? '').trim(),
      paraQuien: String(f.get('paraQuien') ?? 'adulto'),
      horarios: f.getAll('horarios').map(String),
      contacto,
      motivo: String(f.get('motivo') ?? '').trim(),
      origen: String(f.get('origen') ?? ''),
      consentimiento: f.get('consentimiento') === 'on',
      zonaHoraria: zona,
      ref: recomendacion.current,
      sitio_web: String(f.get('sitio_web') ?? ''),
      ms: Date.now() - inicio.current,
    };

    const e: Errores = {};
    if (datos.nombre.length < 2) e.nombre = 'Escribe tu nombre.';
    if (!EMAIL.test(datos.email)) e.email = 'Revisa el correo: parece incompleto.';
    if (contacto === 'whatsapp' && !datos.telefono) e.telefono = 'Para escribirte por WhatsApp necesito tu número.';
    if (!datos.consentimiento) e.consentimiento = 'Necesito tu autorización para poder contactarte.';
    setErrores(e);
    setFallo('');
    if (Object.keys(e).length) {
      enfocarPrimerError(e);
      return;
    }

    setFase('enviando');
    try {
      const r = await fetch('/api/inscripciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      const res = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string; errores?: Errores };
      if (r.ok && res.ok) {
        setResumen({
          nombre: datos.nombre.split(' ')[0],
          destino: contacto === 'whatsapp' ? `por WhatsApp al ${datos.telefono}` : `a ${datos.email}`,
          porCorreo: contacto === 'email',
        });
        setFase('enviada');
        return;
      }
      if (res.errores) {
        setErrores(res.errores);
        enfocarPrimerError(res.errores);
      }
      setFallo(res.mensaje ?? 'No se pudo enviar la solicitud. Inténtalo de nuevo.');
    } catch {
      setFallo('No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.');
    }
    setFase('inicial');
  }

  if (fase === 'enviada') {
    return (
      <div className="ventana ventana--hecho" role="status">
        <h3 ref={hechoRef} tabIndex={-1}>
          Solicitud enviada
        </h3>
        <p>
          Gracias, {resumen.nombre}. Leo cada mensaje personalmente y te escribiré {resumen.destino} para coordinar
          tu primera sesión.
        </p>
        <p className="nota">
          {resumen.porCorreo
            ? 'Si no ves mi respuesta en unos días, revisa la carpeta de correo no deseado o escríbeme a'
            : 'Si no recibes mi mensaje en unos días, escríbeme a'}{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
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
    <form ref={formRef} className="ventana" onSubmit={enviar} noValidate>
      <div className="campo">
        <label htmlFor="f-nombre">¿Cómo te llamas?</label>
        <input id="f-nombre" name="nombre" type="text" autoComplete="name" maxLength={80} required {...aria('nombre')} />
        {err('nombre')}
      </div>

      <div className="campo">
        <label htmlFor="f-email">Correo electrónico</label>
        <input
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={120}
          required
          {...aria('email')}
        />
        {err('email')}
      </div>

      <fieldset className="campo">
        <legend>¿Para quién es la consulta?</legend>
        <div className="opciones">
          <label className="opcion">
            <input type="radio" name="paraQuien" value="adulto" defaultChecked />
            <span>Para mí</span>
          </label>
          <label className="opcion">
            <input type="radio" name="paraQuien" value="adolescente" />
            <span>Para un adolescente a mi cargo</span>
          </label>
        </div>
      </fieldset>

      <fieldset className="campo">
        <legend>
          ¿Qué horarios te acomodan? <span className="suave">En tu hora local</span>
        </legend>
        <div className="opciones">
          <label className="opcion">
            <input type="checkbox" name="horarios" value="manana" />
            <span>Mañana</span>
          </label>
          <label className="opcion">
            <input type="checkbox" name="horarios" value="tarde" />
            <span>Tarde</span>
          </label>
          <label className="opcion">
            <input type="checkbox" name="horarios" value="noche" />
            <span>Noche</span>
          </label>
        </div>
      </fieldset>

      <fieldset className="campo">
        <legend>¿Por dónde prefieres que te responda?</legend>
        <div className="opciones">
          <label className="opcion">
            <input
              type="radio"
              name="contacto"
              value="email"
              checked={contacto === 'email'}
              onChange={() => setContacto('email')}
            />
            <span>Correo</span>
          </label>
          <label className="opcion">
            <input
              type="radio"
              name="contacto"
              value="whatsapp"
              checked={contacto === 'whatsapp'}
              onChange={() => setContacto('whatsapp')}
            />
            <span>WhatsApp</span>
          </label>
        </div>
      </fieldset>

      <div className="campo">
        <label htmlFor="f-telefono">
          WhatsApp o teléfono {contacto === 'email' && <span className="suave">Opcional</span>}
        </label>
        <input
          id="f-telefono"
          name="telefono"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          maxLength={30}
          placeholder="+56 9 1234 5678"
          {...aria('telefono')}
        />
        {err('telefono')}
      </div>

      <div className="campo">
        <label htmlFor="f-motivo">
          Si quieres, cuéntame en pocas líneas qué te trae <span className="suave">Opcional</span>
        </label>
        <textarea id="f-motivo" name="motivo" rows={4} maxLength={800} aria-describedby="ayuda-motivo" />
        <p className="campo__ayuda" id="ayuda-motivo">
          Basta una frase. Lo demás lo conversamos en la sesión.
        </p>
      </div>

      <div className="campo">
        <label htmlFor="f-origen">
          ¿Cómo llegaste hasta aquí? <span className="suave">Opcional</span>
        </label>
        <select id="f-origen" name="origen" defaultValue="">
          <option value="">Prefiero no decirlo</option>
          <option value="recomendacion">Me lo recomendó alguien</option>
          <option value="buscador">Buscando en internet</option>
          <option value="redes">Por redes sociales</option>
          <option value="otro">De otra forma</option>
        </select>
      </div>

      {/* Campo trampa para robots: las personas no lo ven ni lo alcanzan con el teclado. */}
      <div className="trampa" aria-hidden="true">
        <label htmlFor="f-sitio">No completes este campo</label>
        <input id="f-sitio" name="sitio_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="campo campo--acepto">
        <label className="acepto">
          <input type="checkbox" name="consentimiento" required {...aria('consentimiento')} />
          <span>
            Autorizo a {site.nombre} a usar estos datos para contactarme, según la{' '}
            <Link href="/privacidad">política de privacidad</Link>.
          </span>
        </label>
        {err('consentimiento')}
      </div>

      {fallo && (
        <p className="aviso-error" role="alert">
          {fallo}
        </p>
      )}

      <button className="btn btn--luz btn--ancho" type="submit" disabled={fase === 'enviando'}>
        {fase === 'enviando' ? 'Enviando solicitud' : 'Enviar solicitud'}
      </button>
    </form>
  );
}
