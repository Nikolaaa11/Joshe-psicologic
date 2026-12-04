import type { Placa } from './placa';

/** Las cinco series del brief, más el manifiesto y una imagen suelta. */
export const SERIES = [
  { id: 'manifiesto', nombre: 'Manifiesto' },
  { id: 'semana', nombre: 'Lo insignificante de la semana' },
  { id: 'glosario', nombre: 'Glosario insignificante' },
  { id: 'escenas', nombre: 'Escenas' },
  { id: 'subrayados', nombre: 'Subrayados' },
  { id: 'como', nombre: 'Cómo trabajamos' },
  { id: 'libre', nombre: 'Sin serie' },
] as const;

export type SerieId = (typeof SERIES)[number]['id'];

/**
 * Borrador de la primera publicación: el manifiesto en seis imágenes.
 * Las frases salen de la "ideología" del brief. Es un punto de partida para corregir, no un texto cerrado.
 */
export const MANIFIESTO: Placa[] = [
  { titulo: 'Nada de lo que dices es in/significante.', cuerpo: '', pie: '', fondo: 'papel' },
  {
    titulo: 'Empezamos por lo que nadie toma en serio.',
    cuerpo: 'Un lapsus. El nombre que no te sale. El chiste que se te escapó. El resto de un sueño.\n\nFreud construyó el psicoanálisis con eso.',
    pie: '',
    fondo: 'papel',
  },
  {
    titulo: 'No somos dueños de nuestra casa.',
    cuerpo: 'Lo que decimos dice más de lo que queremos decir.',
    pie: '',
    fondo: 'tinta',
  },
  {
    titulo: 'El síntoma es un mensaje, no un error.',
    cuerpo: 'No buscamos eliminarlo rápido, sino escuchar qué dice.',
    pie: '',
    fondo: 'papel',
  },
  {
    titulo: 'No hay recetas, tips ni pasos.',
    cuerpo: 'No prometemos felicidad ni optimización.\n\nCada análisis inventa su propio camino.',
    pie: '',
    fondo: 'papel',
  },
  {
    titulo: 'Somos Bautista y Nacho.',
    cuerpo:
      'Dos psicólogos, uno argentino y uno chileno, en Barcelona. Atendemos online, en español.\n\nLa primera entrevista se reserva desde el enlace de la bio.',
    pie: '',
    fondo: 'tinta',
  },
];
