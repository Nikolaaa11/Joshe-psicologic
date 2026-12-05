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
    'Bautista y Nacho, psicólogos de orientación psicoanalítica. Atención online y en español, desde Barcelona. Reserva una primera entrevista.',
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

/** Lo que pensamos: las ideas del brief, escritas para quien llega, sin jerga. */
export const ideas = [
  {
    tesis: 'Decimos más de lo que queremos decir.',
    texto: 'Lo que se escapa al hablar también cuenta. Por eso escuchamos los detalles.',
  },
  {
    tesis: 'El síntoma es un mensaje, no un error.',
    texto: 'No buscamos hacerlo callar cuanto antes, sino entender qué dice.',
  },
  {
    tesis: 'El deseo no es un objetivo que cumplir.',
    texto: 'Insiste, se contradice y no se agota. No prometemos felicidad ni una versión mejorada de ti.',
  },
  { tesis: 'No hay recetas.', texto: 'Ni consejos ni pasos que seguir. Cada análisis encuentra su propio camino.' },
  { tesis: 'Las contradicciones son lo humano.', texto: 'No las corregimos: las escuchamos.' },
  { tesis: 'Las respuestas no las tenemos nosotros.', texto: 'Se construyen entre dos, sesión a sesión.' },
] as const;

/** Cómo se empieza. Es una secuencia: por eso va numerada en la página. */
export function pasos(conCal: boolean) {
  return [
    { titulo: 'Eliges un horario', texto: 'Aquí mismo, sin escribir mensajes. Ves las horas en tu hora local.' },
    conCal
      ? {
          titulo: 'Te llega la confirmación',
          texto: 'Por correo, con el enlace de la videollamada. Antes de la entrevista te escribe quien te atiende.',
        }
      : {
          titulo: 'Te escribimos nosotros',
          texto: 'Uno de los dos te escribe para confirmar la cita y enviarte el enlace de la videollamada.',
        },
    {
      titulo: 'Primera entrevista',
      texto: 'Nos cuentas qué te trae y resolvemos tus dudas. No es un test ni un diagnóstico.',
    },
    {
      titulo: 'Decides si seguir',
      texto: 'Si seguimos, acordamos frecuencia, horario y honorarios. Si no, no te compromete a nada.',
    },
  ];
}

/**
 * Quiénes somos, uno por uno. Sale del currículum de cada uno: solo formación y trabajo,
 * nunca datos de contacto personales ni documentos de identidad.
 * Las fotos están en public/equipo (480 × 600, vertical), pasadas a tinta azul.
 * Para cambiar una: se reemplaza contenido/equipo/<nombre>-original.jpg y se ejecuta
 * contenido/equipo/tinta.py, que escribe la versión de la web.
 */
export const equipo = [
  {
    nombre: 'Bautista',
    completo: 'Bautista Squire',
    foto: '/equipo/bautista.jpg',
    origen: 'Psicólogo, de Argentina',
    texto:
      'Licenciado en Psicología por la Universidad Nacional de Córdoba. Hizo su tesis dentro de un proyecto de investigación sobre neurocognición y coordinó talleres con adolescentes en un voluntariado comunitario. En Barcelona acompaña a niños y adolescentes con necesidades específicas. Tiene, además, título de profesor de música.',
  },
  {
    nombre: 'Nacho',
    completo: 'José Ignacio Abarca',
    foto: '/equipo/nacho.jpg',
    origen: 'Psicólogo, de Chile',
    texto:
      'Psicólogo por la Universidad Autónoma de Chile. Trabajó en convivencia escolar y estuvo a cargo del programa de salud mental de un centro de salud familiar. Atiende consulta online desde 2022 y, en Barcelona, trabaja con adolescentes en un hospital de día.',
  },
] as const;

export const preguntas = [
  {
    q: '¿Cómo funciona lo online?',
    a: 'Por videollamada, desde donde estés. Necesitas un sitio donde puedas hablar sin que te interrumpan y, si puedes, auriculares.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Los honorarios y la frecuencia los hablamos en la primera entrevista, antes de que decidas nada.',
  },
  {
    q: '¿Quién me atiende?',
    a: 'Uno de los dos. Puedes elegir con quién o dejar que lo decidamos según el horario.',
  },
  {
    q: '¿Es confidencial?',
    a: 'Sí. Lo que hablamos queda entre tú y quien te atiende, protegido por el secreto profesional.',
  },
  {
    q: '¿Y si no sé por dónde empezar?',
    a: 'No hace falta saberlo. Muchas veces se empieza por algo que parece pequeño, y con eso basta.',
  },
] as const;
