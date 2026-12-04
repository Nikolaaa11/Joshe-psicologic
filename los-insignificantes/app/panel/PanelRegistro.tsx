'use client';

import { useEffect, useMemo, useState } from 'react';
import { Marca } from '@/components/Marca';
import { enlaceGoogleCalendar } from '@/lib/calendario';
import { sitio } from '@/lib/sitio';
import { ANALISTA_NOMBRE, ESTADOS, ESTADO_NOMBRE, ORIGEN_NOMBRE, type Estado, type Origen, type Reserva } from '@/lib/tipos';

type Filtro = Estado | 'todas';

function cuando(iso: string, zona?: string): string {
  try {
    return new Intl.DateTimeFormat('es', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: zona || undefined,
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function agendar(r: Reserva): string {
  return enlaceGoogleCalendar({
    titulo: 'Primera entrevista',
    detalle: 'Entrevista por videollamada.',
    inicio: r.horario || undefined,
    minutos: sitio.agenda.minutos,
    invitado: r.contacto,
  });
}

export function PanelRegistro({
  iniciales,
  visitas,
  dias,
  problema,
}: {
  iniciales: Reserva[];
  visitas: Record<Origen, number>;
  dias: number;
  problema: string;
}) {
  const [filas, setFilas] = useState(iniciales);
  const [filtro, setFiltro] = useState<Filtro>('todas');
  const [aviso, setAviso] = useState('');
  // Las fechas dependen de la zona horaria de quien mira: se pintan solo en el navegador.
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  const embudo = useMemo(() => {
    const desde = new Date(Date.now() - dias * 86_400_000).toISOString();
    const recientes = filas.filter((f) => f.creada >= desde);
    return {
      reservaron: recientes.length,
      deInstagram: recientes.filter((f) => f.origen === 'instagram').length,
      asistieron: recientes.filter((f) => f.estado === 'asistio').length,
    };
  }, [filas, dias]);

  const cuentas = useMemo(() => {
    const c: Record<string, number> = { todas: filas.length };
    for (const e of ESTADOS) c[e] = filas.filter((f) => f.estado === e).length;
    return c;
  }, [filas]);

  const visibles = filtro === 'todas' ? filas : filas.filter((f) => f.estado === filtro);

  function avisar(texto: string) {
    setAviso(texto);
    setTimeout(() => setAviso(''), 3200);
  }

  async function actualizar(id: string, cambio: { estado?: Estado; notas?: string }, hecho: string) {
    const r = await fetch(`/api/panel/reservas/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cambio),
    });
    if (r.status === 401) {
      window.location.href = '/panel/login';
      return;
    }
    const res = (await r.json().catch(() => ({}))) as { reserva?: Reserva; mensaje?: string };
    if (!r.ok || !res.reserva) {
      avisar(res.mensaje ?? 'No se ha podido guardar. Inténtalo de nuevo.');
      return;
    }
    setFilas((prev) => prev.map((f) => (f.id === id ? res.reserva! : f)));
    avisar(hecho);
  }

  async function eliminar(f: Reserva) {
    if (!window.confirm(`¿Borrar definitivamente los datos de ${f.nombre}? No se puede deshacer.`)) return;
    const r = await fetch(`/api/panel/reservas/${f.id}`, { method: 'DELETE' });
    if (r.status === 401) {
      window.location.href = '/panel/login';
      return;
    }
    if (!r.ok) {
      avisar('No se ha podido borrar. Inténtalo de nuevo.');
      return;
    }
    setFilas((prev) => prev.filter((x) => x.id !== f.id));
    avisar('Datos borrados');
  }

  async function salir() {
    await fetch('/api/panel/logout', { method: 'POST' });
    window.location.href = '/panel/login';
  }

  return (
    <div className="panel">
      <header className="panel__cabecera">
        <div>
          <Marca />
          <h1>Registro</h1>
        </div>
        <div className="panel__acciones">
          <a className="enlace" href="/panel/imagenes">
            Hacer imágenes
          </a>
          <a className="enlace" href="/api/panel/export">
            Descargar hoja de cálculo
          </a>
          <a className="enlace" href="/" target="_blank" rel="noopener">
            Ver el sitio
          </a>
          <button className="enlace" type="button" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {problema && (
        <p className="panel__problema" role="alert">
          No se ha podido leer el registro. {problema}
        </p>
      )}

      <dl className="embudo" aria-label={`Últimos ${dias} días`}>
        <div>
          <dt>Llegaron desde Instagram</dt>
          <dd>
            {visitas.instagram}
            <small>
              de {visitas.instagram + visitas.directo + visitas.otro} visitas en {dias} días
            </small>
          </dd>
        </div>
        <div>
          <dt>Reservaron</dt>
          <dd>
            {embudo.reservaron}
            <small>{embudo.deInstagram} desde Instagram</small>
          </dd>
        </div>
        <div>
          <dt>Asistieron</dt>
          <dd>
            {embudo.asistieron}
            <small>se marca en cada reserva</small>
          </dd>
        </div>
      </dl>

      <nav className="panel__filtros" aria-label="Filtrar por estado">
        {(['todas', ...ESTADOS] as Filtro[]).map((f) => (
          <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
            {f === 'todas' ? 'Todas' : ESTADO_NOMBRE[f]} {cuentas[f]}
          </button>
        ))}
      </nav>

      <main className="panel__lista">
        {visibles.length === 0 && (
          <p className="panel__vacio">
            {filas.length === 0 ? 'Cuando alguien reserve, aparecerá aquí.' : 'No hay reservas en este estado.'}
          </p>
        )}

        {visibles.map((f) => (
          <article key={f.id} className="hoja fila" data-estado={f.estado}>
            <div className="fila__cima">
              <div>
                <h2>{f.nombre}</h2>
                <p className="fila__cuando">
                  {f.horario ? (montado ? `${cuando(f.horario)}, en tu hora` : 'Con horario') : 'Sin horario elegido'}
                  {montado && f.horario && f.zonaHoraria && ` (${cuando(f.horario, f.zonaHoraria)} para la persona)`}
                </p>
              </div>
              <label className="fila__estado">
                <span>Estado</span>
                <select value={f.estado} onChange={(e) => actualizar(f.id, { estado: e.target.value as Estado }, 'Estado actualizado')}>
                  {ESTADOS.map((e) => (
                    <option key={e} value={e}>
                      {ESTADO_NOMBRE[e]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="fila__contacto">
              <a href={`mailto:${f.contacto}`}>{f.contacto}</a>
              {f.telefono && (
                <a href={`https://wa.me/${f.telefono.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {f.telefono}
                </a>
              )}
              <a href={agendar(f)} target="_blank" rel="noopener noreferrer">
                Agendar en Google Calendar
              </a>
            </div>

            <dl className="fila__datos">
              <div>
                <dt>Con quién</dt>
                <dd>{f.con ? ANALISTA_NOMBRE[f.con] : 'Le da igual'}</dd>
              </div>
              <div>
                <dt>Llegó desde</dt>
                <dd>{ORIGEN_NOMBRE[f.origen]}</dd>
              </div>
              <div>
                <dt>Reservó por</dt>
                <dd>{f.via === 'cal' ? 'Cal.com' : 'El formulario del sitio'}</dd>
              </div>
              <div>
                <dt>Solicitud recibida</dt>
                <dd>{montado ? cuando(f.creada) : ''}</dd>
              </div>
              {f.recordada && (
                <div>
                  <dt>Recordatorio enviado</dt>
                  <dd>{montado ? cuando(f.recordada) : ''}</dd>
                </div>
              )}
            </dl>

            {f.motivo && <blockquote className="fila__motivo">{f.motivo}</blockquote>}

            <form
              className="fila__notas"
              onSubmit={(e) => {
                e.preventDefault();
                actualizar(f.id, { notas: String(new FormData(e.currentTarget).get('notas') ?? '') }, 'Nota guardada');
              }}
            >
              <label htmlFor={`notas-${f.id}`}>Notas de coordinación (no clínicas)</label>
              <textarea id={`notas-${f.id}`} name="notas" rows={2} defaultValue={f.notas} maxLength={2000} />
              <div className="fila__pie">
                <button className="enlace" type="submit">
                  Guardar nota
                </button>
                <button className="enlace peligro" type="button" onClick={() => eliminar(f)}>
                  Borrar datos
                </button>
              </div>
            </form>
          </article>
        ))}
      </main>

      <p className="panel__aviso" role="status" aria-live="polite" data-visible={aviso ? '' : undefined}>
        {aviso}
      </p>
    </div>
  );
}
