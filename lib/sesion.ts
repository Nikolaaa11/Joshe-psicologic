import 'server-only';
import crypto from 'node:crypto';
import { cookies, headers } from 'next/headers';

const COOKIE = 'panel_sesion';
const DURACION_S = 60 * 60 * 24 * 7;

export function panelConfigurado(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

function firmar(carga: string): string {
  return crypto.createHmac('sha256', process.env.SESSION_SECRET!).update(carga).digest('base64url');
}

function iguales(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function claveCorrecta(intento: string): boolean {
  if (!panelConfigurado()) return false;
  return iguales(intento, process.env.ADMIN_PASSWORD!);
}

export async function abrirSesion(): Promise<void> {
  const carga = Buffer.from(JSON.stringify({ exp: Date.now() + DURACION_S * 1000 })).toString('base64url');
  const jar = await cookies();
  jar.set(COOKIE, `${carga}.${firmar(carga)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: DURACION_S,
  });
}

export async function cerrarSesion(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function haySesion(): Promise<boolean> {
  if (!panelConfigurado()) return false;
  const jar = await cookies();
  const valor = jar.get(COOKIE)?.value;
  if (!valor) return false;
  const [carga, firma] = valor.split('.');
  if (!carga || !firma || !iguales(firma, firmar(carga))) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(carga, 'base64url').toString('utf8')) as { exp: number };
    return typeof exp === 'number' && exp > Date.now();
  } catch {
    return false;
  }
}

/** Rechaza peticiones que no nacen en el propio sitio. */
export async function mismoOrigen(): Promise<boolean> {
  const h = await headers();
  const origen = h.get('origin');
  const host = h.get('x-forwarded-host') ?? h.get('host');
  if (!origen || !host) return false;
  try {
    return new URL(origen).host === host;
  } catch {
    return false;
  }
}

export async function ipCliente(): Promise<string> {
  const h = await headers();
  return (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'desconocida';
}

/** Límite simple por IP. Vive en la memoria de la función: frena ráfagas, no reemplaza a un firewall. */
const ventanas = new Map<string, number[]>();
export function dentroDelLimite(llave: string, maximo: number, ventanaMs: number): boolean {
  const ahora = Date.now();
  const marcas = (ventanas.get(llave) ?? []).filter((t) => ahora - t < ventanaMs);
  if (marcas.length >= maximo) {
    ventanas.set(llave, marcas);
    return false;
  }
  marcas.push(ahora);
  ventanas.set(llave, marcas);
  if (ventanas.size > 5000) ventanas.clear();
  return true;
}
