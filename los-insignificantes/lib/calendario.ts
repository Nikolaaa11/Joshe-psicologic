/** Utilidades de fecha y enlace a Google Calendar. Sirven igual en el navegador y en el servidor. */

export function horaEn(fecha: Date, zona?: string): string {
  return new Intl.DateTimeFormat('es', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: zona,
  }).format(fecha);
}

/** La hora, como número de 0 a 23, que marca el reloj de una zona en ese instante. */
export function horaNumero(fecha: Date, zona: string): number {
  return Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: zona }).format(fecha));
}

/** "jueves, 10 de diciembre" */
export function diaLargo(fecha: Date, zona?: string): string {
  return new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', timeZone: zona }).format(fecha);
}

function sello(fecha: Date): string {
  return fecha.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/**
 * Enlace que abre Google Calendar con un evento ya escrito. Quien lo abre lo
 * revisa y lo guarda en su propio calendario; el invitado recibe la invitación.
 */
export function enlaceGoogleCalendar(evento: {
  titulo: string;
  detalle?: string;
  inicio?: string;
  minutos?: number;
  invitado?: string;
}): string {
  const p = new URLSearchParams({ action: 'TEMPLATE', text: evento.titulo });
  if (evento.detalle) p.set('details', evento.detalle);
  if (evento.inicio) {
    const desde = new Date(evento.inicio);
    if (!Number.isNaN(desde.getTime())) {
      const hasta = new Date(desde.getTime() + (evento.minutos ?? 60) * 60_000);
      p.set('dates', `${sello(desde)}/${sello(hasta)}`);
    }
  }
  if (evento.invitado) p.set('add', evento.invitado);
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
