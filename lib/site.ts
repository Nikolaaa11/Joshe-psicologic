/** Datos del sitio. Todo lo que aparece aquí sale del CV de José Ignacio. */

function urlBase(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (propia) return propia;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

/** Página de reservas de Google Calendar, si existe. Solo se aceptan direcciones de Google. */
function urlReservas(): string {
  const valor = (process.env.NEXT_PUBLIC_AGENDA_URL ?? '').trim();
  try {
    const u = new URL(valor);
    const deGoogle = u.hostname === 'calendar.google.com' || u.hostname === 'calendar.app.google';
    return u.protocol === 'https:' && deGoogle ? valor : '';
  } catch {
    return '';
  }
}

export const site = {
  nombre: 'José Ignacio Abarca',
  nombreCompleto: 'José Ignacio Abarca Fuentealba',
  oficio: 'Psicólogo',
  descriptor: 'Psicoterapia online',
  email: 'psi.joseabarca@gmail.com',
  /** Solo dígitos, con código de país. Vacío = no se muestra WhatsApp. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? '').replace(/\D/g, ''),
  ciudad: 'Barcelona',
  zonaHoraria: 'Europe/Madrid',
  zonaChile: 'America/Santiago',
  /**
   * Calendario de la solicitud: horas de Barcelona entre las que puede empezar
   * una sesión, duración que se propone al agendar y días que se muestran.
   */
  agenda: { desde: 8, hasta: 23, minutos: 60, dias: 60 },
  reservas: urlReservas(),
  url: urlBase(),
  titulo: 'José Ignacio Abarca, psicólogo. Psicoterapia online en español',
  descripcion:
    'Psicoterapia individual por videollamada para adolescentes y adultos, en español, desde Barcelona. Ansiedad, depresión, trauma, identidad y relaciones.',
} as const;

/** Enlace de WhatsApp con un saludo ya escrito. Cadena vacía si no hay número configurado. */
export const enlaceWhatsApp = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hola José Ignacio, quisiera pedir una primera sesión.')}`
  : '';

export const motivos = [
  {
    frase: 'No puedo dejar de darle vueltas a todo.',
    nombre: 'Ansiedad',
    corto: 'Ansiedad',
    tema: 'ansiedad',
    texto:
      'Preocupación que no se apaga, el cuerpo en alerta, noches en que cuesta dormir. En terapia buscamos aliviarla y también entender qué la enciende y qué lugar ocupa en tu vida.',
  },
  {
    frase: 'Hace tiempo que nada me entusiasma.',
    nombre: 'Ánimo bajo y depresión',
    corto: 'Ánimo bajo',
    tema: 'animo',
    texto:
      'Un cansancio que no se pasa durmiendo, desinterés, culpa, la sensación de ir en automático. Le damos espacio a eso, sin apurarlo y sin restarle importancia.',
  },
  {
    frase: 'Lo que pasó sigue apareciendo.',
    nombre: 'Trauma',
    corto: 'Trauma',
    tema: 'trauma',
    texto:
      'Hay experiencias que no terminan cuando terminan. Trabajamos a tu ritmo: no tienes que contar nada antes de sentir que puedes hacerlo.',
  },
  {
    frase: 'No termino de saber quién soy.',
    nombre: 'Identidad e identidad de género',
    corto: 'Identidad',
    tema: 'identidad',
    texto:
      'Preguntas sobre quién eres, cómo te nombras y cómo quieres vivir. Un espacio respetuoso, sin moldes ni respuestas hechas de antemano.',
  },
  {
    frase: 'Siempre me pasa lo mismo con la gente.',
    nombre: 'Relaciones',
    corto: 'Relaciones',
    tema: 'relaciones',
    texto:
      'Vínculos que se repiten, dificultad para poner límites, rupturas, soledad. Poder mirar el patrón suele ser el primer paso para que deje de mandar.',
  },
  {
    frase: 'Mi hijo adolescente está distinto y no sé cómo ayudarlo.',
    nombre: 'Adolescencia',
    corto: 'Adolescencia',
    tema: 'adolescencia',
    texto:
      'Atiendo a adolescentes en un espacio propio, y converso con su familia cuando hace falta. Si eres madre, padre o estás a cargo, puedes escribirme tú.',
  },
] as const;

/** La consulta de un vistazo. Solo hechos; lo que no está definido se dice tal cual. */
export const datosConsulta = [
  { rotulo: 'Modalidad', texto: 'Psicoterapia individual por videollamada, en español.' },
  { rotulo: 'Para quién', texto: 'Adolescentes y adultos. Con adolescentes, converso con su familia cuando hace falta.' },
  { rotulo: 'Enfoque', texto: 'Integral, con perspectiva psicoanalítica.' },
  { rotulo: 'Confidencialidad', texto: 'Lo que hablamos en sesión está protegido por el secreto profesional.' },
  {
    rotulo: 'Formación',
    texto:
      'Psicólogo por la Universidad Autónoma de Chile. Máster en psicoanálisis en la Universitat de Barcelona, en curso. Supervisión clínica regular.',
  },
  { rotulo: 'Valor', texto: 'Te lo informo al coordinar la primera hora, antes de que te comprometas a nada.' },
] as const;

export const pasos = [
  {
    titulo: 'Me escribes',
    texto: 'Completas el formulario con lo básico. No necesitas explicarlo todo ni tenerlo claro.',
  },
  {
    titulo: 'Te respondo yo',
    texto: 'Leo cada mensaje personalmente y te escribo para coordinar día y hora según tu zona horaria.',
  },
  {
    titulo: 'Tenemos una primera sesión',
    texto:
      'Nos conocemos por videollamada. Me cuentas qué te trae y resuelvo tus dudas sobre cómo sería trabajar juntos.',
  },
  {
    titulo: 'Decidimos cómo seguir',
    texto:
      'Si a los dos nos hace sentido, acordamos frecuencia y horario. Si no, te oriento sobre otras alternativas.',
  },
] as const;

export const trayectoria = [
  {
    periodo: '2018',
    cargo: 'Título de Psicólogo',
    lugar: 'Universidad Autónoma de Chile, Santiago',
    detalle: '',
  },
  {
    periodo: '2019 a 2020',
    cargo: 'Psicólogo de convivencia escolar',
    lugar: 'Liceo Ignacio Carrera Pinto',
    detalle:
      'Contención emocional, intervención en crisis y talleres de habilidades socioemocionales con estudiantes, docentes y familias.',
  },
  {
    periodo: '2020 a 2022',
    cargo: 'Encargado del Programa de Salud Mental',
    lugar: 'CESFAM Doñihue',
    detalle:
      'Atención clínica a población adulta e infantojuvenil, coordinación de la red de derivación y primeros auxilios psicológicos durante la pandemia.',
  },
  {
    periodo: '2022 a hoy',
    cargo: 'Consulta particular online',
    lugar: 'Práctica privada',
    detalle: 'Psicoterapia individual con adolescentes y adultos.',
  },
  {
    periodo: '2024 a 2025',
    cargo: 'Psicólogo encargado del Programa de Parentalidad',
    lugar: 'SENDA, Área de Prevención',
    detalle:
      'Talleres de involucramiento parental en más de 15 establecimientos y organizaciones, con más de 500 familias.',
  },
  {
    periodo: '2025 a hoy',
    cargo: 'Máster en Actuación Clínica en Psicoanálisis y Psicopatología',
    lugar: 'Universitat de Barcelona',
    detalle: 'En curso.',
  },
  {
    periodo: '2026',
    cargo: 'Monitor ocupacional',
    lugar: 'Hospital de Día Infantil y Juvenil, Fundació Hospitalàries Martorell',
    detalle:
      'Acompañamiento de adolescentes junto a un equipo de psicología, psiquiatría, enfermería, musicoterapia y educación.',
  },
] as const;

export const preguntas = [
  {
    q: '¿Cómo es la primera sesión?',
    a: 'Es una conversación para conocernos. Me cuentas, a tu ritmo, qué te trae. Yo te explico cómo trabajo y vemos juntos si tiene sentido continuar.',
  },
  {
    q: '¿Se puede hacer terapia de verdad por videollamada?',
    a: 'Atiendo en esta modalidad desde 2022. Para la mayoría de las personas una videollamada permite trabajar con la misma seriedad que en una consulta presencial, con la ventaja de hacerlo desde un lugar propio. Si en tu caso no fuera lo más adecuado, te lo diré con claridad.',
  },
  {
    q: '¿Cuánto dura un proceso?',
    a: 'Depende de lo que busques y de lo que vaya apareciendo. No hay un número fijo de sesiones: lo vamos revisando juntos.',
  },
  {
    q: '¿Cuánto cuesta la sesión?',
    a: 'Te informo el valor y las formas de pago cuando coordinamos la primera hora, antes de que te comprometas a nada.',
  },
  {
    q: '¿Lo que cuente es confidencial?',
    a: 'Sí. Lo que hablamos en sesión está protegido por el secreto profesional. Los datos que envías en el formulario se guardan cifrados y se usan únicamente para responderte.',
  },
  {
    q: '¿Atiendes a adolescentes?',
    a: 'Sí. Si eres madre, padre o estás a cargo de un adolescente, puedes escribirme tú. Coordinamos una primera conversación para entender la situación.',
  },
  {
    q: '¿Atiendes urgencias?',
    a: 'No. Si tú o alguien cercano está en riesgo ahora, llama al 024 o al 112 en España, al *4141 o al 131 en Chile, o acude al servicio de urgencias más cercano.',
  },
] as const;
