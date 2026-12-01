export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h2'; texto: string }
  | { tipo: 'ul'; items: string[] };

export type Recurso = {
  slug: string;
  titulo: string;
  resumen: string;
  fecha: string;
  minutos: number;
  bloques: Bloque[];
};

export const recursos: Recurso[] = [
  {
    slug: 'cuando-ir-a-terapia',
    titulo: '¿Cómo saber si es momento de ir a terapia?',
    resumen:
      'No hace falta tocar fondo ni tener un diagnóstico. Algunas señales de que hablar con un psicólogo puede ayudarte.',
    fecha: '2026-12-01',
    minutos: 4,
    bloques: [
      {
        tipo: 'p',
        texto:
          'Mucha gente posterga la terapia porque siente que lo suyo "no es para tanto". Compara su malestar con el de otros, concluye que debería poder sola y sigue adelante. A veces eso funciona. Otras veces el malestar se queda, cambia de forma y empieza a ocupar más espacio del que uno quisiera.',
      },
      {
        tipo: 'p',
        texto:
          'No existe un umbral oficial de sufrimiento para pedir una hora. La pregunta útil no es si estás lo bastante mal, sino si lo que te pasa te está costando más de lo que quieres pagar.',
      },
      { tipo: 'h2', texto: 'Señales que conviene escuchar' },
      {
        tipo: 'ul',
        items: [
          'Llevas semanas durmiendo mal, con el cuerpo tenso o con la cabeza acelerada.',
          'Cosas que antes disfrutabas te dan lo mismo.',
          'Te descubres repitiendo la misma historia con parejas, amistades o jefaturas.',
          'Algo que ocurrió hace tiempo sigue volviendo, aunque intentes no pensar en ello.',
          'Tienes una decisión importante por delante y no consigues pensarla con claridad.',
          'La gente cercana te dice que te nota distinto.',
        ],
      },
      { tipo: 'h2', texto: 'También se puede ir sin un motivo claro' },
      {
        tipo: 'p',
        texto:
          'Hay quienes llegan diciendo "no sé bien por qué vengo". Es un punto de partida tan válido como cualquier otro. Parte del trabajo de las primeras sesiones consiste justamente en ponerle palabras a eso que todavía no las tiene.',
      },
      { tipo: 'h2', texto: 'Cuándo no esperar' },
      {
        tipo: 'p',
        texto:
          'Si has pensado en hacerte daño o sientes que no puedes garantizar tu seguridad, no esperes a tener una hora: llama al 024 o al 112 en España, al *4141 o al 131 en Chile, o acude a un servicio de urgencias. Una consulta online como la mía no reemplaza esa atención.',
      },
    ],
  },
  {
    slug: 'primera-sesion-online',
    titulo: 'Cómo es una primera sesión de terapia online',
    resumen: 'Qué pasa en ese primer encuentro por videollamada, qué preparar y qué puedes preguntar.',
    fecha: '2026-12-01',
    minutos: 4,
    bloques: [
      {
        tipo: 'p',
        texto:
          'La primera sesión suele dar más nervios que todas las demás. Es normal: vas a hablar de cosas personales con alguien que no conoces, y encima a través de una pantalla. Saber qué esperar ayuda.',
      },
      { tipo: 'h2', texto: 'Antes de conectarte' },
      {
        tipo: 'ul',
        items: [
          'Busca un lugar donde nadie te interrumpa ni te escuche. Una pieza con la puerta cerrada basta.',
          'Usa audífonos: mejoran el sonido y cuidan tu privacidad.',
          'Prueba la cámara y la conexión unos minutos antes.',
          'Ten agua a mano. Pañuelos también, por si acaso.',
        ],
      },
      { tipo: 'h2', texto: 'Durante la sesión' },
      {
        tipo: 'p',
        texto:
          'Es una conversación, no un examen. Te voy a preguntar qué te trae y vas a contar lo que quieras contar, en el orden que te salga. No hay respuestas correctas, y los silencios también forman parte.',
      },
      {
        tipo: 'p',
        texto:
          'Hacia el final te explico cómo trabajo y conversamos sobre frecuencia, horarios y valores. Es un buen momento para preguntar todo lo que necesites saber.',
      },
      { tipo: 'h2', texto: 'Preguntas que puedes hacer' },
      {
        tipo: 'ul',
        items: [
          '¿Desde qué enfoque trabajas y qué significa eso en la práctica?',
          '¿Cada cuánto serían las sesiones?',
          '¿Qué pasa si necesito cancelar o cambiar una hora?',
          '¿Cómo se maneja la confidencialidad?',
        ],
      },
      { tipo: 'h2', texto: 'Después' },
      {
        tipo: 'p',
        texto:
          'No tienes que decidir en el momento. Sentirse en confianza con el terapeuta importa, y es legítimo tomarse unos días para pensarlo. Si sientes que no es para ti, también está bien decirlo.',
      },
    ],
  },
  {
    slug: 'perspectiva-psicoanalitica',
    titulo: 'Terapia con perspectiva psicoanalítica: qué esperar',
    resumen: 'Sin diván obligatorio y sin silencios eternos. Cómo se trabaja y para quién puede servir.',
    fecha: '2026-12-01',
    minutos: 4,
    bloques: [
      {
        tipo: 'p',
        texto:
          'La palabra "psicoanálisis" trae imágenes de película: un diván, un señor que no habla y años de sesiones. La práctica actual es bastante más cercana que eso.',
      },
      { tipo: 'h2', texto: 'La idea de fondo' },
      {
        tipo: 'p',
        texto:
          'Una perspectiva psicoanalítica parte de que lo que nos pasa tiene sentido, aunque no siempre lo conozcamos. Los síntomas, los tropiezos que se repiten y las cosas que evitamos dicen algo de nuestra historia y de cómo aprendimos a arreglárnoslas.',
      },
      {
        tipo: 'p',
        texto:
          'Por eso el trabajo no consiste solo en quitar un síntoma. Consiste en entender de dónde viene y qué función cumple, para que tengas más libertad frente a él.',
      },
      { tipo: 'h2', texto: 'Cómo se ve en una sesión' },
      {
        tipo: 'ul',
        items: [
          'Hablas de lo que te ocupa, sin una pauta fija ni tareas obligatorias.',
          'Yo escucho, pregunto y te devuelvo lo que voy notando: lo que se repite, lo que cuesta decir.',
          'Importa tu historia, y también lo que te pasa hoy.',
          'El ritmo lo marcas tú. Nadie te obliga a hablar de lo que no quieres.',
        ],
      },
      { tipo: 'h2', texto: 'Un enfoque integral' },
      {
        tipo: 'p',
        texto:
          'Trabajo con una perspectiva psicoanalítica dentro de un enfoque integral. Eso quiere decir que adapto la manera de trabajar a quien tengo delante: no es lo mismo acompañar a un adolescente que a un adulto, ni una crisis reciente que un malestar que lleva años.',
      },
      { tipo: 'h2', texto: '¿Es para mí?' },
      {
        tipo: 'p',
        texto:
          'Suele servir a quienes, además de sentirse mejor, quieren entenderse. Si prefieres otro tipo de trabajo, lo conversamos en la primera sesión y te oriento sobre alternativas.',
      },
    ],
  },
];

export function recurso(slug: string): Recurso | undefined {
  return recursos.find((r) => r.slug === slug);
}

export function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(iso),
  );
}
