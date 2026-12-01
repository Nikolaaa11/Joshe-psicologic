'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';
import { EVENTO_TEMA } from '@/lib/tema';
import { HORARIOS, HORARIO_NOMBRE, TEMAS, TEMA_NOMBRE, type Horario, type Tema } from '@/lib/tipos';
import { IconoCheck } from './Iconos';

type Fase = 'llenando' | 'enviando' | 'enviada';
type Errores = Record<string, string>;

type Datos = {
  paraQuien: 'adulto' | 'adolescente';
  temas: Tema[];
  motivo: string;
  horarios: Horario[];
  contacto: 'email' | 'whatsapp';
  nombre: string;
  email: string;
  telefono: string;
  origen: string;
  consentimiento: boolean;
};

const INICIAL: Datos = {
  paraQuien: 'adulto',
  temas: [],
  motivo: '',
  horarios: [],
  contacto: 'email',
  nombre: '',
  email: '',
  telefono: '',
  origen: '',
  consentimiento: false,
};

const TITULOS = ['¿Para quién es la consulta?', '¿Qué te trae?', '¿Cuándo te acomoda?', '¿Cómo te contacto?'];
const ULTIMO = TITULOS.length - 1;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];
}

export function Formulario() {
  const [paso, setPaso] = useState(0);
  const [d, setD] = useState<Datos>(INICIAL);
  const [fase, setFase] = useState<Fase>('llenando');
  const [errores, setErrores] = useState<Errores>({});
  const [fallo, setFallo] = useState('');
  const [zona, setZona] = useState('');

  const inicio = useRef(0);
  const recomendacion = useRef('');
  const trampa = useRef<HTMLInputElement>(null);
  const tarjeta = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const moverFoco = useRef(false);

  const set = <K extends keyof Datos>(campo: K, valor: Datos[K]) => setD((prev) => ({ ...prev, [campo]: valor }));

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

    // Un motivo elegido en el explorador de arriba llega aquí ya marcado.
    const alElegir = (e: Event) => {
      const tema = (e as CustomEvent<string>).detail as Tema;
      if (!TEMAS.includes(tema)) return;
      setD((prev) => (prev.temas.includes(tema) ? prev : { ...prev, temas: [...prev.temas, tema] }));
    };
    window.addEventListener(EVENTO_TEMA, alElegir);
    return () => window.removeEventListener(EVENTO_TEMA, alElegir);
  }, []);

  // Al cambiar de paso, el foco va al título para lectores de pantalla y teclado.
  useEffect(() => {
    if (!moverFoco.current) return;
    moverFoco.current = false;
    titulo.current?.focus();
  }, [paso, fase]);

  function irA(n: number) {
    moverFoco.current = true;
    setErrores({});
    setFallo('');
    setPaso(n);
  }

  function validarFinal(): Errores {
    const e: Errores = {};
    if (d.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre.';
    if (!EMAIL.test(d.email.trim())) e.email = 'Revisa el correo: parece incompleto.';
    if (d.contacto === 'whatsapp' && !d.telefono.trim()) e.telefono = 'Para escribirte por WhatsApp necesito tu número.';
    if (!d.consentimiento) e.consentimiento = 'Necesito tu autorización para poder contactarte.';
    return e;
  }

  function enfocarPrimerError(e: Errores) {
    const primero = Object.keys(e)[0];
    if (primero) tarjeta.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
  }

  async function alEnviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (fase === 'enviando') return;
    if (paso < ULTIMO) {
      irA(paso + 1);
      return;
    }

    const e = validarFinal();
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
        body: JSON.stringify({
          ...d,
          nombre: d.nombre.trim(),
          email: d.email.trim(),
          telefono: d.telefono.trim(),
          motivo: d.motivo.trim(),
          zonaHoraria: zona,
          ref: recomendacion.current,
          sitio_web: trampa.current?.value ?? '',
          ms: Date.now() - inicio.current,
        }),
      });
      const res = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string; errores?: Errores };
      if (r.ok && res.ok) {
        moverFoco.current = true;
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
    setFase('llenando');
  }

  if (fase === 'enviada') {
    const porCorreo = d.contacto === 'email';
    return (
      <div className="solicitud__tarjeta solicitud__tarjeta--hecho" role="status">
        <span className="hecho__sello">
          <IconoCheck />
        </span>
        <h3 ref={titulo} tabIndex={-1}>
          Solicitud enviada
        </h3>
        <p>
          Gracias, {d.nombre.trim().split(' ')[0]}. Leo cada mensaje personalmente y te escribiré{' '}
          {porCorreo ? `a ${d.email.trim()}` : `por WhatsApp al ${d.telefono.trim()}`} para coordinar tu primera sesión.
        </p>
        <p className="nota">
          {porCorreo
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
    <div className="solicitud__tarjeta" ref={tarjeta}>
      <ol className="avance" aria-hidden="true">
        {TITULOS.map((t, i) => (
          <li key={t} data-hecho={i <= paso ? '' : undefined} />
        ))}
      </ol>
      <p className="avance__texto" aria-live="polite">
        Paso {paso + 1} de {TITULOS.length}
      </p>

      <form onSubmit={alEnviar} noValidate>
        <div className="paso" key={paso} role="group" aria-labelledby="paso-titulo">
          <h3 id="paso-titulo" ref={titulo} tabIndex={-1}>
            {TITULOS[paso]}
          </h3>

          {paso === 0 && (
            <div className="tarjetas-opcion">
              <label className="tarjeta-opcion">
                <input
                  type="radio"
                  name="paraQuien"
                  value="adulto"
                  checked={d.paraQuien === 'adulto'}
                  onChange={() => set('paraQuien', 'adulto')}
                />
                <span>
                  <strong>Para mí</strong>
                  <small>Quiero empezar terapia.</small>
                </span>
              </label>
              <label className="tarjeta-opcion">
                <input
                  type="radio"
                  name="paraQuien"
                  value="adolescente"
                  checked={d.paraQuien === 'adolescente'}
                  onChange={() => set('paraQuien', 'adolescente')}
                />
                <span>
                  <strong>Para un adolescente a mi cargo</strong>
                  <small>Soy su madre, su padre o la persona responsable.</small>
                </span>
              </label>
            </div>
          )}

          {paso === 1 && (
            <>
              <p className="paso__ayuda">Marca lo que se parezca. Puedes dejarlo en blanco y seguir.</p>
              <div className="fichas">
                {TEMAS.map((t) => (
                  <label className="ficha" key={t}>
                    <input
                      type="checkbox"
                      name="temas"
                      value={t}
                      checked={d.temas.includes(t)}
                      onChange={() => set('temas', alternar(d.temas, t))}
                    />
                    <span>{TEMA_NOMBRE[t]}</span>
                  </label>
                ))}
              </div>
              <div className="campo">
                <label htmlFor="f-motivo">
                  Si quieres, cuéntame un poco más <span className="suave">Opcional</span>
                </label>
                <textarea
                  id="f-motivo"
                  name="motivo"
                  rows={3}
                  maxLength={800}
                  value={d.motivo}
                  onChange={(e) => set('motivo', e.target.value)}
                  aria-describedby="ayuda-motivo"
                />
                <p className="campo__ayuda" id="ayuda-motivo">
                  Basta una frase. Lo demás lo conversamos en la sesión.
                </p>
              </div>
            </>
          )}

          {paso === 2 && (
            <>
              <fieldset className="campo">
                <legend>
                  Horarios que te sirven <span className="suave">En tu hora local</span>
                </legend>
                <div className="fichas">
                  {HORARIOS.map((h) => (
                    <label className="ficha" key={h}>
                      <input
                        type="checkbox"
                        name="horarios"
                        value={h}
                        checked={d.horarios.includes(h)}
                        onChange={() => set('horarios', alternar(d.horarios, h))}
                      />
                      <span>{HORARIO_NOMBRE[h]}</span>
                    </label>
                  ))}
                </div>
                {zona && <p className="campo__ayuda">Tu zona horaria: {zona.replace(/_/g, ' ')}.</p>}
              </fieldset>
              <fieldset className="campo">
                <legend>¿Por dónde prefieres que te responda?</legend>
                <div className="fichas">
                  <label className="ficha">
                    <input
                      type="radio"
                      name="contacto"
                      value="email"
                      checked={d.contacto === 'email'}
                      onChange={() => set('contacto', 'email')}
                    />
                    <span>Correo</span>
                  </label>
                  <label className="ficha">
                    <input
                      type="radio"
                      name="contacto"
                      value="whatsapp"
                      checked={d.contacto === 'whatsapp'}
                      onChange={() => set('contacto', 'whatsapp')}
                    />
                    <span>WhatsApp</span>
                  </label>
                </div>
              </fieldset>
            </>
          )}

          {paso === 3 && (
            <>
              <div className="campo">
                <label htmlFor="f-nombre">Tu nombre</label>
                <input
                  id="f-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  required
                  value={d.nombre}
                  onChange={(e) => set('nombre', e.target.value)}
                  {...aria('nombre')}
                />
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
                  value={d.email}
                  onChange={(e) => set('email', e.target.value)}
                  {...aria('email')}
                />
                {err('email')}
              </div>
              <div className="campo">
                <label htmlFor="f-telefono">
                  WhatsApp o teléfono {d.contacto === 'email' && <span className="suave">Opcional</span>}
                </label>
                <input
                  id="f-telefono"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={30}
                  placeholder="+56 9 1234 5678"
                  value={d.telefono}
                  onChange={(e) => set('telefono', e.target.value)}
                  {...aria('telefono')}
                />
                {err('telefono')}
              </div>
              <div className="campo">
                <label htmlFor="f-origen">
                  ¿Cómo llegaste hasta aquí? <span className="suave">Opcional</span>
                </label>
                <select id="f-origen" name="origen" value={d.origen} onChange={(e) => set('origen', e.target.value)}>
                  <option value="">Prefiero no decirlo</option>
                  <option value="recomendacion">Me lo recomendó alguien</option>
                  <option value="buscador">Buscando en internet</option>
                  <option value="redes">Por redes sociales</option>
                  <option value="otro">De otra forma</option>
                </select>
              </div>
              <div className="campo campo--acepto">
                <label className="acepto">
                  <input
                    type="checkbox"
                    name="consentimiento"
                    required
                    checked={d.consentimiento}
                    onChange={(e) => set('consentimiento', e.target.checked)}
                    {...aria('consentimiento')}
                  />
                  <span>
                    Autorizo a {site.nombre} a usar estos datos para contactarme, según la{' '}
                    <Link href="/privacidad">política de privacidad</Link>.
                  </span>
                </label>
                {err('consentimiento')}
              </div>
            </>
          )}
        </div>

        {/* Campo trampa para robots: las personas no lo ven ni lo alcanzan con el teclado. */}
        <div className="trampa" aria-hidden="true">
          <label htmlFor="f-sitio">No completes este campo</label>
          <input id="f-sitio" ref={trampa} name="sitio_web" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {fallo && (
          <p className="aviso-error" role="alert">
            {fallo}
          </p>
        )}

        <div className="paso__acciones">
          {paso > 0 ? (
            <button className="btn btn--texto" type="button" onClick={() => irA(paso - 1)}>
              Atrás
            </button>
          ) : (
            <span />
          )}
          <button className="btn btn--primario btn--grande" type="submit" disabled={fase === 'enviando'}>
            {paso < ULTIMO ? 'Continuar' : fase === 'enviando' ? 'Enviando solicitud' : 'Enviar solicitud'}
          </button>
        </div>
      </form>
    </div>
  );
}
