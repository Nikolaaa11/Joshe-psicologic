'use client';

import { useEffect, useMemo, useState } from 'react';
import { enlaceGoogleCalendar } from '@/lib/calendario';
import { site } from '@/lib/site';
import {
  ESTADOS,
  ESTADO_NOMBRE,
  HORARIO_NOMBRE,
  ORIGEN_NOMBRE,
  PARA_QUIEN_NOMBRE,
  TEMA_NOMBRE,
  type Estado,
  type Inscripcion,
} from '@/lib/tipos';

type Filtro = Estado | 'todas';

function fecha(iso: string): string {
  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

function horaAlla(zona: string): string {
  if (!zona) return '';
  try {
    return new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: zona }).format(
      new Date(),
    );
  } catch {
    return '';
  }
}

/** La hora propuesta, vista desde la zona horaria de quien la propuso. */
function horaDeLaPersona(iso: string, zona: string): string {
  if (!zona) return '';
  try {
    return new Intl.DateTimeFormat('es', {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: zona,
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function enlaceAgendar(f: Inscripcion): string {
  return enlaceGoogleCalendar({
    titulo: `Sesión con ${site.nombre}`,
    detalle: 'Sesión por videollamada.',
    inicio: f.propuesta || undefined,
    minutos: site.agenda.minutos,
    invitado: f.email,
  });
}

function slug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export function PanelSolicitudes({
  iniciales,
  problema,
  urlSitio,
}: {
  iniciales: Inscripcion[];
  problema: string;
  urlSitio: string;
}) {
  const [filas, setFilas] = useState(iniciales);
  const [filtro, setFiltro] = useState<Filtro>('todas');
  const [aviso, setAviso] = useState('');
  const [quien, setQuien] = useState('');
  // Fechas y horas dependen de la zona horaria de quien mira: se pintan solo en el navegador.
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  const cuentas = useMemo(() => {
    const c: Record<string, number> = { todas: filas.length };
    for (const e of ESTADOS) c[e] = filas.filter((f) => f.estado === e).length;
    return c;
  }, [filas]);

  const origenes = useMemo(() => {
    const c = new Map<string, number>();
    for (const f of filas) {
      const llave = f.ref ? `Enlace: ${f.ref}` : f.origen ? ORIGEN_NOMBRE[f.origen] : 'Sin dato';
      c.set(llave, (c.get(llave) ?? 0) + 1);
    }
    return [...c.entries()].sort((a, b) => b[1] - a[1]);
  }, [filas]);

  const visibles = filtro === 'todas' ? filas : filas.filter((f) => f.estado === filtro);
  const enlace = quien.trim() ? `${urlSitio}/?ref=${slug(quien)}` : '';

  function avisar(texto: string) {
    setAviso(texto);
    setTimeout(() => setAviso(''), 3500);
  }

  async function actualizar(id: string, cambio: { estado?: Estado; notas?: string }, hecho: string) {
    const r = await fetch(`/api/panel/inscripciones/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cambio),
    });
    const res = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string; inscripcion?: Inscripcion };
    if (r.status === 401) {
      window.location.href = '/panel/login';
      return;
    }
    if (!r.ok || !res.inscripcion) {
      avisar(res.mensaje ?? 'No se pudo guardar el cambio. Inténtalo de nuevo.');
      return;
    }
    setFilas((prev) => prev.map((f) => (f.id === id ? res.inscripcion! : f)));
    avisar(hecho);
  }

  async function eliminar(f: Inscripcion) {
    if (!window.confirm(`¿Eliminar definitivamente la solicitud de ${f.nombre}? No se puede deshacer.`)) return;
    const r = await fetch(`/api/panel/inscripciones/${f.id}`, { method: 'DELETE' });
    if (r.status === 401) {
      window.location.href = '/panel/login';
      return;
    }
    if (!r.ok) {
      avisar('No se pudo eliminar la solicitud. Inténtalo de nuevo.');
      return;
    }
    setFilas((prev) => prev.filter((x) => x.id !== f.id));
    avisar('Solicitud eliminada');
  }

  async function salir() {
    await fetch('/api/panel/logout', { method: 'POST' });
    window.location.href = '/panel/login';
  }

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(enlace);
      avisar('Enlace copiado');
    } catch {
      window.prompt('Copia este enlace:', enlace);
    }
  }

  return (
    <div className="panel">
      <header className="panel__cabecera">
        <div>
          <h1>Solicitudes de primera sesión</h1>
          <p>
            {filas.length === 0
              ? 'Todavía no hay solicitudes.'
              : `${filas.length} en total. ${cuentas.nueva} sin responder.`}
          </p>
        </div>
        <div className="panel__acciones">
          <a className="pbtn" href="/api/panel/export">
            Descargar CSV
          </a>
          <a className="pbtn" href="/" target="_blank" rel="noopener">
            Ver el sitio
          </a>
          <button className="pbtn" type="button" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {problema && (
        <p className="panel__problema" role="alert">
          No se pudieron leer las solicitudes. {problema}
        </p>
      )}

      <nav className="panel__filtros" aria-label="Filtrar por estado">
        {(['todas', ...ESTADOS] as Filtro[]).map((f) => (
          <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
            {f === 'todas' ? 'Todas' : ESTADO_NOMBRE[f]} <span>{cuentas[f]}</span>
          </button>
        ))}
      </nav>

      <div className="panel__cuerpo">
        <main className="panel__lista">
          {visibles.length === 0 && (
            <p className="panel__vacio">
              {filas.length === 0
                ? 'Cuando alguien envíe el formulario del sitio, su solicitud aparecerá aquí.'
                : 'No hay solicitudes en este estado.'}
            </p>
          )}

          {visibles.map((f) => (
            <article key={f.id} className="solicitud-fila" data-estado={f.estado}>
              <div className="solicitud-fila__cima">
                <div>
                  <h2>{f.nombre}</h2>
                  <p className="solicitud-fila__fecha">{montado ? `Recibida el ${fecha(f.creada)}` : 'Recibida'}</p>
                </div>
                <label className="solicitud-fila__estado">
                  <span>Estado</span>
                  <select
                    value={f.estado}
                    onChange={(e) =>
                      actualizar(f.id, { estado: e.target.value as Estado }, 'Estado actualizado')
                    }
                  >
                    {ESTADOS.map((e) => (
                      <option key={e} value={e}>
                        {ESTADO_NOMBRE[e]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="solicitud-fila__contacto">
                <a className="pbtn pbtn--fuerte" href={`mailto:${f.email}`}>
                  Escribir a {f.email}
                </a>
                {f.telefono && (
                  <a
                    className="pbtn"
                    href={`https://wa.me/${f.telefono.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp {f.telefono}
                  </a>
                )}
                <a className="pbtn" href={enlaceAgendar(f)} target="_blank" rel="noopener noreferrer">
                  Agendar en Google Calendar
                </a>
              </div>

              <dl className="solicitud-fila__datos">
                {f.propuesta && (
                  <div className="solicitud-fila__propuesta">
                    <dt>Propone</dt>
                    <dd>
                      {montado ? `${fecha(f.propuesta)}, en tu hora` : 'Día y hora'}
                      {montado && horaDeLaPersona(f.propuesta, f.zonaHoraria) &&
                        ` (${horaDeLaPersona(f.propuesta, f.zonaHoraria)} para la persona)`}
                    </dd>
                  </div>
                )}
                <div>
                  <dt>Consulta</dt>
                  <dd>{PARA_QUIEN_NOMBRE[f.paraQuien]}</dd>
                </div>
                <div>
                  <dt>Prefiere que le respondan por</dt>
                  <dd>{f.contacto === 'whatsapp' ? 'WhatsApp' : 'Correo'}</dd>
                </div>
                {f.horarios.length > 0 && (
                  <div>
                    <dt>Horarios</dt>
                    <dd>{f.horarios.map((h) => HORARIO_NOMBRE[h]).join(', ')}</dd>
                  </div>
                )}
                <div>
                  <dt>Zona horaria</dt>
                  <dd>
                    {f.zonaHoraria || 'Sin dato'}
                    {montado && horaAlla(f.zonaHoraria) && ` (allá son las ${horaAlla(f.zonaHoraria)})`}
                  </dd>
                </div>
                {f.temas && f.temas.length > 0 && (
                  <div>
                    <dt>Qué le trae</dt>
                    <dd>{f.temas.map((t) => TEMA_NOMBRE[t]).join(', ')}</dd>
                  </div>
                )}
                <div>
                  <dt>Cómo llegó</dt>
                  <dd>
                    {f.origen ? ORIGEN_NOMBRE[f.origen] : 'Sin dato'}
                    {f.ref && `, por el enlace «${f.ref}»`}
                  </dd>
                </div>
              </dl>

              {f.motivo && (
                <blockquote className="solicitud-fila__motivo">
                  <p>{f.motivo}</p>
                </blockquote>
              )}

              <form
                className="solicitud-fila__notas"
                onSubmit={(e) => {
                  e.preventDefault();
                  const notas = String(new FormData(e.currentTarget).get('notas') ?? '');
                  actualizar(f.id, { notas }, 'Nota guardada');
                }}
              >
                <label htmlFor={`notas-${f.id}`}>Notas internas</label>
                <textarea id={`notas-${f.id}`} name="notas" rows={2} defaultValue={f.notas} maxLength={4000} />
                <div className="solicitud-fila__pie">
                  <button className="pbtn" type="submit">
                    Guardar nota
                  </button>
                  <button className="pbtn pbtn--peligro" type="button" onClick={() => eliminar(f)}>
                    Eliminar solicitud
                  </button>
                </div>
              </form>
            </article>
          ))}
        </main>

        <aside className="panel__lado">
          <section>
            <h2>De dónde llegan</h2>
            {origenes.length === 0 ? (
              <p className="panel__suave">Aparecerá cuando lleguen solicitudes.</p>
            ) : (
              <ul className="panel__origenes">
                {origenes.map(([nombre, n]) => (
                  <li key={nombre}>
                    <span>{nombre}</span>
                    <strong>{n}</strong>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2>Enlace de recomendación</h2>
            <p className="panel__suave">
              Crea un enlace para cada persona o institución que te deriva pacientes. Así sabrás quién envió cada
              solicitud.
            </p>
            <label htmlFor="quien">Quién recomienda</label>
            <input
              id="quien"
              type="text"
              value={quien}
              onChange={(e) => setQuien(e.target.value)}
              placeholder="Por ejemplo: Colegio San Luis"
            />
            {enlace && (
              <>
                <p className="panel__enlace">{enlace}</p>
                <button className="pbtn" type="button" onClick={copiarEnlace}>
                  Copiar enlace
                </button>
              </>
            )}
          </section>
        </aside>
      </div>

      <p className="panel__aviso" role="status" aria-live="polite" data-visible={aviso ? '' : undefined}>
        {aviso}
      </p>
    </div>
  );
}
