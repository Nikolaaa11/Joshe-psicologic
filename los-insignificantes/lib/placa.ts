/**
 * Dibuja una imagen de Instagram (1080 × 1350) con la identidad de la marca:
 * una página de cuaderno, con tinta azul, la línea roja del margen y el bolígrafo rojo
 * para marcar el «in» o el punto final. Piazzolla para leer y Archivo para los datos.
 * Todo ocurre en el navegador; el texto no se envía a ningún lado.
 */

export const ANCHO = 1080;
export const ALTO = 1350;

export type Fondo = 'papel' | 'tinta';
export type Placa = { titulo: string; cuerpo: string; pie: string; fondo: Fondo };
export type Fuentes = { serif: string; sans: string };
export type Encabezado = { serie: string; numero: string; cuenta: string };

/**
 * «papel» es la página clara; «tinta», la de noche. Sobre la noche, el rojo y el gris
 * se aclaran un paso para que se lean. (La clave «oxido» es el rojo del bolígrafo:
 * se llama así desde la primera versión de la marca.)
 */
const TONOS = {
  papel: {
    fondo: '#FAFAF7',
    texto: '#1E2A5A',
    suave: 'rgba(30,42,90,0.86)',
    oxido: '#C63A2C',
    gris: '#5B6280',
    margen: 'rgba(205,74,60,0.72)',
  },
  tinta: {
    fondo: '#141B3B',
    texto: '#EEF0F7',
    suave: 'rgba(238,240,247,0.86)',
    oxido: '#F0715F',
    gris: '#B9BFD6',
    margen: 'rgba(240,113,95,0.45)',
  },
} as const;

type Tono = (typeof TONOS)[Fondo];
type Segmento = { texto: string; cursiva: boolean; color?: 'oxido' };
type Palabra = { segmentos: Segmento[]; punto?: boolean };
type Estilo = { familia: string; peso: number; px: number; espaciado: number };

const MARGEN = 96;
/** La línea roja del margen, como en el sitio. */
const LINEA = 62;
const ANCHO_TEXTO = ANCHO - MARGEN * 2;
const ARRIBA = 232;
const ABAJO = ALTO - MARGEN - 118;
const TAMANOS_TITULO = [136, 124, 112, 100, 92, 84, 76, 68, 60, 54];
const TAMANOS_CUERPO = [40, 36, 32];

/** Las familias que cargó next/font, tal como quedaron en las variables de CSS. */
export function leerFuentes(): Fuentes {
  const css = getComputedStyle(document.documentElement);
  return {
    serif: css.getPropertyValue('--font-serif').trim() || 'Georgia, serif',
    sans: css.getPropertyValue('--font-sans').trim() || 'system-ui, sans-serif',
  };
}

export async function cargarFuentes(f: Fuentes): Promise<void> {
  const muestra = 'Añ';
  await Promise.all([
    document.fonts.load(`360 100px ${f.serif}`, muestra),
    document.fonts.load(`italic 360 100px ${f.serif}`, muestra),
    document.fonts.load(`400 40px ${f.serif}`, muestra),
    document.fonts.load(`italic 430 30px ${f.serif}`, muestra),
    document.fonts.load(`400 27px ${f.sans}`, muestra),
    document.fonts.load(`500 25px ${f.sans}`, muestra),
  ]).catch(() => {});
}

function usar(ctx: CanvasRenderingContext2D, e: Estilo, cursiva = false) {
  ctx.font = `${cursiva ? 'italic ' : ''}${e.peso} ${e.px}px ${e.familia}`;
  // No todos los navegadores lo tienen; sin él, el texto queda apenas más abierto.
  if ('letterSpacing' in ctx) (ctx as unknown as { letterSpacing: string }).letterSpacing = `${e.espaciado}px`;
}

/**
 * «insignificante» se compone como en el logotipo: una sola palabra, con el «in» en rojo.
 * También acepta la forma antigua con barra, «in/significante», y la escribe sin ella.
 */
function juego(segmentos: Segmento[]): Segmento[] {
  if (segmentos.length !== 1 || segmentos[0].cursiva) return segmentos;
  const m = /^([^a-záéíóúñ]*)(in)\/?(significantes?)([^a-záéíóúñ]*)$/i.exec(segmentos[0].texto);
  if (!m) return segmentos;
  const partes: Segmento[] = [];
  if (m[1]) partes.push({ texto: m[1], cursiva: false });
  partes.push({ texto: m[2], cursiva: false, color: 'oxido' });
  partes.push({ texto: m[3] + m[4], cursiva: false });
  return partes;
}

/**
 * Separa una línea en palabras. Lo que va *entre asteriscos* queda en cursiva.
 * Con `marcar`, la palabra «insignificante» lleva el «in» en rojo.
 */
function palabrasDe(linea: string, estado: { cursiva: boolean }, marcar = false): Palabra[] {
  const palabras: Palabra[] = [];
  for (const bruto of linea.split(/\s+/).filter(Boolean)) {
    const segmentos: Segmento[] = [];
    let actual = '';
    const cerrar = () => {
      if (actual) segmentos.push({ texto: actual, cursiva: estado.cursiva });
      actual = '';
    };
    for (const c of bruto) {
      if (c === '*') {
        cerrar();
        estado.cursiva = !estado.cursiva;
      } else actual += c;
    }
    cerrar();
    if (segmentos.length) palabras.push({ segmentos: marcar ? juego(segmentos) : segmentos });
  }
  return palabras;
}

function anchoPalabra(ctx: CanvasRenderingContext2D, p: Palabra, e: Estilo): number {
  let w = 0;
  for (const s of p.segmentos) {
    usar(ctx, e, s.cursiva);
    w += ctx.measureText(s.texto).width;
  }
  return p.punto ? w + e.px * 0.2 : w;
}

/**
 * Parte el texto en renglones que entran en el ancho. Una línea vacía separa párrafos.
 * En la frase principal (`titulo`), «insignificante» lleva el «in» en rojo y rodeado, y el punto final
 * se vuelve un punto rojo; si ya hay un «in» marcado, el punto queda en tinta: un solo acento.
 */
function renglones(ctx: CanvasRenderingContext2D, texto: string, e: Estilo, titulo: boolean): Palabra[][] {
  const lineas = texto.replace(/\r/g, '').split('\n');
  const estado = { cursiva: false };
  const parrafos = lineas.map((l) => palabrasDe(l, estado, titulo));
  const hayMarca = parrafos.some((p) => p.some((w) => w.segmentos.some((g) => g.color === 'oxido')));

  if (titulo && !hayMarca) {
    const ultima = [...parrafos].reverse().find((p) => p.length)?.at(-1);
    const seg = ultima?.segmentos.at(-1);
    if (ultima && seg && /[^.]\.$/.test(seg.texto)) {
      seg.texto = seg.texto.slice(0, -1);
      ultima.punto = true;
    }
  }

  usar(ctx, e);
  const espacio = ctx.measureText(' ').width;
  const salida: Palabra[][] = [];
  for (const parrafo of parrafos) {
    if (!parrafo.length) {
      salida.push([]);
      continue;
    }
    let renglon: Palabra[] = [];
    let ancho = 0;
    for (const p of parrafo) {
      const w = anchoPalabra(ctx, p, e);
      if (renglon.length && ancho + espacio + w > ANCHO_TEXTO) {
        salida.push(renglon);
        renglon = [];
        ancho = 0;
      }
      ancho += (renglon.length ? espacio : 0) + w;
      renglon.push(p);
    }
    salida.push(renglon);
  }
  // Sin renglones vacíos al principio ni al final.
  while (salida.length && !salida[0].length) salida.shift();
  while (salida.length && !salida[salida.length - 1].length) salida.pop();
  return salida;
}

function alto(lineas: Palabra[][], interlinea: number): number {
  return lineas.reduce((h, l) => h + (l.length ? interlinea : interlinea * 0.55), 0);
}

/** El círculo de bolígrafo alrededor del «in», el mismo trazo que en el sitio (dibujado en una caja de 200 × 190). */
function circulo(ctx: CanvasRenderingContext2D, x: number, base: number, ancho: number, px: number, color: string) {
  const izq = x - px * 0.2;
  const arriba = base - px * 0.74;
  const w = ancho + px * 0.42;
  const h = px * 0.96;
  const P = (a: number, b: number): [number, number] => [izq + (a / 200) * w, arriba + (b / 190) * h];
  const tramos: number[][] = [
    [116, 3, 54, 10, 24, 48],
    [2, 76, 6, 133, 42, 158],
    [86, 188, 160, 177, 186, 133],
    [204, 101, 192, 48, 158, 27],
    [132, 11, 96, 11, 70, 21],
  ];
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, px * 0.03);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(...P(150, 22));
  for (const t of tramos) ctx.bezierCurveTo(...P(t[0], t[1]), ...P(t[2], t[3]), ...P(t[4], t[5]));
  ctx.stroke();
  ctx.restore();
}

function pintar(
  ctx: CanvasRenderingContext2D,
  lineas: Palabra[][],
  e: Estilo,
  interlinea: number,
  y: number,
  tono: Tono,
  color: string,
  rodear = false,
): number {
  usar(ctx, e);
  const espacio = ctx.measureText(' ').width;
  let base = y + e.px * 0.8;
  for (const linea of lineas) {
    if (!linea.length) {
      base += interlinea * 0.55;
      continue;
    }
    let x = MARGEN;
    for (const p of linea) {
      for (const s of p.segmentos) {
        usar(ctx, e, s.cursiva);
        ctx.fillStyle = s.color ? tono[s.color] : color;
        ctx.fillText(s.texto, x, base);
        const w = ctx.measureText(s.texto).width;
        if (rodear && s.color) circulo(ctx, x, base, w, e.px, tono[s.color]);
        x += w;
      }
      if (p.punto) {
        // El detalle mínimo de la marca: el punto final, en rojo.
        const r = e.px * 0.075;
        ctx.fillStyle = tono.oxido;
        ctx.beginPath();
        ctx.arc(x + e.px * 0.05 + r, base - r, r, 0, Math.PI * 2);
        ctx.fill();
        x += e.px * 0.2;
      }
      x += espacio;
    }
    base += interlinea;
  }
  return y + alto(lineas, interlinea);
}

export function dibujar(canvas: HTMLCanvasElement, placa: Placa, cabeza: Encabezado, f: Fuentes): void {
  canvas.width = ANCHO;
  canvas.height = ALTO;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const tono = TONOS[placa.fondo];

  ctx.fillStyle = tono.fondo;
  ctx.fillRect(0, 0, ANCHO, ALTO);
  ctx.textBaseline = 'alphabetic';

  // La línea del margen, de arriba abajo.
  ctx.fillStyle = tono.margen;
  ctx.fillRect(LINEA, 0, 2, ALTO);

  // Arriba: la serie, como una nota al margen, en cursiva y en rojo; y el número de placa.
  const nota: Estilo = { familia: f.serif, peso: 430, px: 30, espaciado: 0 };
  usar(ctx, nota, true);
  ctx.fillStyle = tono.oxido;
  if (cabeza.serie) ctx.fillText(cabeza.serie, MARGEN, MARGEN + 24);
  if (cabeza.numero) {
    const chico: Estilo = { familia: f.sans, peso: 500, px: 25, espaciado: 1 };
    usar(ctx, chico);
    ctx.fillStyle = tono.gris;
    const w = ctx.measureText(cabeza.numero).width;
    ctx.fillText(cabeza.numero, ANCHO - MARGEN - w + chico.espaciado, MARGEN + 22);
  }

  // Elegir el tamaño más grande con el que todo entra.
  const disponible = ABAJO - ARRIBA;
  let elegido: { tl: Palabra[][]; cl: Palabra[][]; pl: Palabra[][]; t: Estilo; c: Estilo; n: Estilo; h: number } | null = null;
  for (const pxCuerpo of TAMANOS_CUERPO) {
    for (const pxTitulo of TAMANOS_TITULO) {
      const t: Estilo = { familia: f.serif, peso: 360, px: pxTitulo, espaciado: -pxTitulo * 0.026 };
      const c: Estilo = { familia: f.serif, peso: 400, px: pxCuerpo, espaciado: -pxCuerpo * 0.004 };
      const n: Estilo = { familia: f.sans, peso: 400, px: 27, espaciado: 0 };
      const tl = renglones(ctx, placa.titulo, t, true);
      const cl = renglones(ctx, placa.cuerpo, c, false);
      const pl = renglones(ctx, placa.pie, n, false);
      const palabraLarga = tl.some((l) => l.length === 1 && anchoPalabra(ctx, l[0], t) > ANCHO_TEXTO);
      const h =
        alto(tl, pxTitulo * 1.03) +
        (tl.length && cl.length ? Math.max(40, pxTitulo * 0.5) : 0) +
        alto(cl, pxCuerpo * 1.42) +
        (pl.length && (tl.length || cl.length) ? 44 : 0) +
        alto(pl, 27 * 1.4);
      elegido = { tl, cl, pl, t, c, n, h };
      if (h <= disponible && !palabraLarga) break;
    }
    if (elegido && elegido.h <= disponible) break;
  }

  if (elegido) {
    // El bloque de texto se apoya abajo; el vacío queda arriba.
    let y = Math.max(ARRIBA, ABAJO - elegido.h);
    if (elegido.tl.length) {
      y = pintar(ctx, elegido.tl, elegido.t, elegido.t.px * 1.03, y, tono, tono.texto, true);
      if (elegido.cl.length) y += Math.max(40, elegido.t.px * 0.5);
    }
    if (elegido.cl.length) y = pintar(ctx, elegido.cl, elegido.c, elegido.c.px * 1.42, y, tono, tono.suave);
    const hayAntes = elegido.tl.length > 0 || elegido.cl.length > 0;
    if (elegido.pl.length) pintar(ctx, elegido.pl, elegido.n, 27 * 1.4, y + (hayAntes ? 44 : 0), tono, tono.gris);
  }

  // Abajo: la firma y la cuenta.
  const firma: Estilo = { familia: f.serif, peso: 420, px: 36, espaciado: -0.7 };
  const marca = palabrasDe('los insignificantes', { cursiva: false }, true);
  pintar(ctx, [marca], firma, 36, ALTO - MARGEN - 36 * 0.8, tono, tono.texto);
  if (cabeza.cuenta) {
    const cuenta: Estilo = { familia: f.sans, peso: 400, px: 25, espaciado: 0 };
    usar(ctx, cuenta);
    ctx.fillStyle = tono.gris;
    ctx.fillText(cabeza.cuenta, ANCHO - MARGEN - ctx.measureText(cabeza.cuenta).width, ALTO - MARGEN);
  }
}
