/**
 * Datos del sitio. Los textos de identidad salen del brief de marca
 * "Los insignificantes" (diciembre de 2026).
 */

function urlBase(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (propia) return propia;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

/** Un enlace de Cal.com tiene la forma "usuario/evento". Cualquier otra cosa se ignora. */
function enlaceCal(valor: string | undefined): string {
  const v = (valor ?? '').trim().replace(/^https?:\/\/(app\.)?cal\.com\//, '').replace(/^\/+|\/+$/g, '');
  return /^[a-z0-9._-]+(\/[a-z0-9._-]+){1,2}$/i.test(v) ? v : '';
}

export const sitio = {
  nombre: 'Los insignificantes',
  instagram: 'in.significantes',
  lema: 'Nada de lo que decís es insignificante.',
  bajada: 'Psicoanálisis de lo que parece no importar.',
  descripcion:
    'Bautista y Nacho, psicólogos de orientación psicoanalítica. Desde Barcelona, atención online en español. Reservá una primera entrevista.',
  ciudad: 'Barcelona',
  zonaHoraria: 'Europe/Madrid',
  /** Correo de contacto. Vacío hasta que exista el del dominio propio. */
  email: (process.env.NEXT_PUBLIC_CONTACTO_EMAIL ?? '').trim(),
  url: urlBase(),

  /**
   * Agenda propia (se usa mientras no haya enlaces de Cal.com).
   * Días: 1 = lunes … 7 = domingo. Horas de Barcelona en que puede empezar una entrevista.
   */
  agenda: { dias: [1, 2, 3, 4, 5], desde: 9, hasta: 21, minutos: 60, ventanaDias: 45 },

  /** Agenda de Cal.com de cada uno. Con al menos un enlace, el sitio muestra Cal.com en vez de la agenda propia. */
  cal: {
    bautista: enlaceCal(process.env.NEXT_PUBLIC_CAL_BAUTISTA),
    nacho: enlaceCal(process.env.NEXT_PUBLIC_CAL_NACHO),
  },
} as const;

export const hayCal = Boolean(sitio.cal.bautista || sitio.cal.nacho);

/** "Ideología", tal como está escrita en el brief. */
export const ideas = [
  { tesis: 'El sujeto está dividido.', texto: 'No somos dueños de nuestra casa. Lo que decimos dice más de lo que queremos decir.' },
  {
    tesis: 'El deseo no es un objetivo a cumplir.',
    texto: 'Es algo que insiste, que se contradice y que no se agota. No prometemos felicidad ni optimización.',
  },
  { tesis: 'El síntoma es un mensaje, no un error.', texto: 'No buscamos eliminarlo rápido, sino escuchar qué dice.' },
  { tesis: 'La cura es singular.', texto: 'No hay recetas, tips ni pasos. Cada análisis inventa su propio camino.' },
  { tesis: 'Las contradicciones son lo humano.', texto: 'No las corregimos: las leemos.' },
  {
    tesis: 'El saber se construye entre dos.',
    texto: 'El analista no tiene las respuestas. El espacio nos transforma también a nosotros mientras lo armamos.',
  },
] as const;

export const preguntas = [
  {
    q: '¿Qué es una primera entrevista?',
    a: 'Una conversación para que cuentes qué te trae y para ver si podemos trabajar juntos. No es un test ni un diagnóstico, y no te compromete a seguir.',
  },
  {
    q: '¿Cómo funciona lo online?',
    a: 'Por videollamada. Necesitás un lugar donde puedas hablar sin que te interrumpan y, si podés, auriculares.',
  },
  {
    q: '¿Y el encuadre?',
    a: 'La frecuencia, el horario y los honorarios los conversamos en esa primera entrevista, antes de que decidas nada.',
  },
  {
    q: '¿Quién me atiende?',
    a: 'Uno de los dos. Podés elegir con quién o dejar que lo definamos según el horario.',
  },
] as const;
