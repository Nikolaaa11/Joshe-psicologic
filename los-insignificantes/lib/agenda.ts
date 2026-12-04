import { sitio } from './sitio';

/** Reglas de la agenda propia. Las usa el calendario en el navegador y las vuelve a comprobar el servidor. */

const DIA: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

/** Día de la semana (1 = lunes) y hora que marca el reloj de Barcelona en ese instante. */
export function enBarcelona(fecha: Date): { dia: number; hora: number; minuto: number } {
  const partes = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: sitio.zonaHoraria,
  }).formatToParts(fecha);
  const de = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '';
  return { dia: DIA[de('weekday')] ?? 0, hora: Number(de('hour')), minuto: Number(de('minute')) };
}

/** ¿Ese instante es un horario que se ofrece? En punto, día y hora de atención, dentro de la ventana. */
export function esHorarioOfrecido(fecha: Date, ahora = new Date()): boolean {
  if (Number.isNaN(fecha.getTime())) return false;
  if (fecha.getUTCSeconds() !== 0 || fecha.getUTCMilliseconds() !== 0) return false;
  const { agenda } = sitio;
  const b = enBarcelona(fecha);
  if (b.minuto !== 0) return false;
  if (!(agenda.dias as readonly number[]).includes(b.dia)) return false;
  if (b.hora < agenda.desde || b.hora >= agenda.hasta) return false;
  // Con al menos 12 horas de margen y no más allá de la ventana.
  const margen = fecha.getTime() - ahora.getTime();
  return margen >= 12 * 3_600_000 && margen <= agenda.ventanaDias * 86_400_000;
}

/** Horarios ofrecidos dentro de un día del calendario local de quien mira. */
export function horariosDelDia(dia: Date, ahora = new Date()): Date[] {
  const lista: Date[] = [];
  for (let h = 0; h < 24; h++) {
    const t = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate(), h, 0, 0, 0);
    if (esHorarioOfrecido(t, ahora)) lista.push(t);
  }
  return lista;
}
