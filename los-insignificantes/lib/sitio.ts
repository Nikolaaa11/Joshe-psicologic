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
  lema: 'Nada de lo que dices es insignificante.',
  bajada: 'Psicoanálisis de lo que parece no importar.',
  descripcion:
    'Bautista y Nacho, psicólogos de orientación psicoanalítica. Desde Barcelona, atención online en español. Reserva una primera entrevista.',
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
    texto: 'El analista no tiene las respuestas. El espacio nos transforma también a nosotros mientras lo construimos.',
  },
] as const;

/**
 * Quiénes somos, uno por uno. Sale del currículum de cada uno: solo formación y trabajo,
 * nunca datos de contacto personales ni documentos de identidad.
 */
export const equipo = [
  {
    nombre: 'Bautista Squire',
    texto:
      'Licenciado en Psicología por la Universidad Nacional de Córdoba, en Argentina. Hizo su tesis dentro de un proyecto de investigación sobre neurocognición y coordinó talleres con adolescentes en un voluntariado comunitario. En Barcelona acompaña a niños y adolescentes con necesidades específicas. Tiene, además, título de profesor de música.',
  },
  {
    nombre: 'José Ignacio Abarca, Nacho',
    texto:
      'Psicólogo por la Universidad Autónoma de Chile. Trabajó en convivencia escolar y estuvo a cargo del programa de salud mental de un centro de salud familiar. Atiende consulta online desde 2022 y, en Barcelona, trabaja con adolescentes en un hospital de día.',
  },
] as const;

export const preguntas = [
  {
    q: '¿Qué es una primera entrevista?',
    a: 'Una conversación para que cuentes qué te trae y para ver si podemos trabajar juntos. No es un test ni un diagnóstico, y no te compromete a seguir.',
  },
  {
    q: '¿Cómo funciona lo online?',
    a: 'Por videollamada. Necesitas un lugar donde puedas hablar sin que te interrumpan y, si puedes, auriculares.',
  },
  {
    q: '¿Y el encuadre?',
    a: 'La frecuencia, el horario y los honorarios los hablamos en esa primera entrevista, antes de que decidas nada.',
  },
  {
    q: '¿Quién me atiende?',
    a: 'Uno de los dos. Puedes elegir con quién o dejar que lo decidamos según el horario.',
  },
] as const;
