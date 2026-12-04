import 'server-only';
import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';
import { ocupaHorario, type Origen, type Reserva } from './tipos';

/**
 * Almacén.
 *
 * Reservas: un archivo por reserva en un almacén privado de Vercel Blob, cifrado con
 * AES-256-GCM antes de salir del servidor.
 * Visitas: un archivo vacío por visita, sin ningún dato de la persona; solo se cuentan.
 * En desarrollo, sin token de Blob, todo va a .data/ dentro del proyecto.
 */

const RESERVAS = 'reservas/';
const VISITAS = 'visitas/';
const LOCAL = path.join(process.cwd(), '.data');

const enVercel = Boolean(process.env.VERCEL);
const conBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export class AlmacenNoConfigurado extends Error {
  constructor(detalle: string) {
    super(`Almacén no configurado: ${detalle}`);
    this.name = 'AlmacenNoConfigurado';
  }
}

function exigirBlobEnVercel() {
  if (enVercel && !conBlob) throw new AlmacenNoConfigurado('falta conectar el almacén de Vercel Blob');
}

function clave(): Buffer | null {
  const valor = process.env.DATA_KEY;
  if (!valor) {
    if (enVercel) throw new AlmacenNoConfigurado('falta DATA_KEY');
    return null;
  }
  const k = Buffer.from(valor, 'base64');
  if (k.length !== 32) throw new AlmacenNoConfigurado('DATA_KEY debe ser de 32 bytes en base64');
  return k;
}

function sellar(r: Reserva): string {
  const k = clave();
  if (!k) return JSON.stringify({ v: 0, datos: r });
  const iv = crypto.randomBytes(12);
  const cifra = crypto.createCipheriv('aes-256-gcm', k, iv);
  const cuerpo = Buffer.concat([cifra.update(JSON.stringify(r), 'utf8'), cifra.final()]);
  return JSON.stringify({
    v: 1,
    iv: iv.toString('base64'),
    tag: cifra.getAuthTag().toString('base64'),
    datos: cuerpo.toString('base64'),
  });
}

function abrir(crudo: string): Reserva {
  const sobre = JSON.parse(crudo) as { v: number; iv?: string; tag?: string; datos: unknown };
  if (sobre.v === 0) return sobre.datos as Reserva;
  const k = clave();
  if (!k) throw new AlmacenNoConfigurado('falta DATA_KEY para leer reservas cifradas');
  const descifra = crypto.createDecipheriv('aes-256-gcm', k, Buffer.from(sobre.iv!, 'base64'));
  descifra.setAuthTag(Buffer.from(sobre.tag!, 'base64'));
  const claro = Buffer.concat([descifra.update(Buffer.from(sobre.datos as string, 'base64')), descifra.final()]);
  return JSON.parse(claro.toString('utf8')) as Reserva;
}

export function idValido(id: string): boolean {
  return /^[a-z0-9]{6,12}-[a-f0-9]{12}$/.test(id);
}

export function nuevoId(): string {
  return `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}`;
}

/* ───────── Reservas ───────── */

export async function guardar(r: Reserva): Promise<void> {
  exigirBlobEnVercel();
  cache = null;
  const sobre = sellar(r);
  if (conBlob) {
    await put(`${RESERVAS}${r.id}.json`, sobre, {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return;
  }
  await fs.mkdir(path.join(LOCAL, RESERVAS), { recursive: true });
  await fs.writeFile(path.join(LOCAL, RESERVAS, `${r.id}.json`), sobre, 'utf8');
}

export async function leer(id: string): Promise<Reserva | null> {
  if (!idValido(id)) return null;
  exigirBlobEnVercel();
  if (conBlob) {
    const r = await get(`${RESERVAS}${id}.json`, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) return null;
    return abrir(await new Response(r.stream).text());
  }
  try {
    return abrir(await fs.readFile(path.join(LOCAL, RESERVAS, `${id}.json`), 'utf8'));
  } catch {
    return null;
  }
}

export async function borrar(id: string): Promise<void> {
  if (!idValido(id)) return;
  exigirBlobEnVercel();
  cache = null;
  if (conBlob) {
    await del(`${RESERVAS}${id}.json`);
    return;
  }
  await fs.rm(path.join(LOCAL, RESERVAS, `${id}.json`), { force: true });
}

async function rutas(prefijo: string): Promise<string[]> {
  if (conBlob) {
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const pagina = await list({ prefix: prefijo, limit: 1000, cursor });
      for (const b of pagina.blobs) out.push(b.pathname.slice(prefijo.length));
      cursor = pagina.hasMore ? pagina.cursor : undefined;
    } while (cursor);
    return out;
  }
  try {
    const entradas = await fs.readdir(path.join(LOCAL, prefijo), { recursive: true, withFileTypes: true });
    return entradas
      .filter((e) => e.isFile())
      .map((e) => path.relative(path.join(LOCAL, prefijo), path.join(e.parentPath, e.name)).split(path.sep).join('/'));
  } catch {
    return [];
  }
}

/** Todas las reservas, la más reciente primero. */
export async function listar(): Promise<Reserva[]> {
  exigirBlobEnVercel();
  const ids = (await rutas(RESERVAS)).map((r) => r.replace(/\.json$/, '')).filter(idValido);
  const out: Reserva[] = [];
  const LOTE = 8;
  for (let n = 0; n < ids.length; n += LOTE) {
    const lote = await Promise.all(
      ids.slice(n, n + LOTE).map((id) =>
        leer(id).catch((e) => {
          console.error('No se pudo leer la reserva', id, e instanceof Error ? e.message : e);
          return null;
        }),
      ),
    );
    for (const r of lote) if (r) out.push(r);
  }
  return out.sort((a, b) => (a.creada < b.creada ? 1 : -1));
}

/** Horarios futuros ya tomados. Se guarda unos segundos en memoria para no releer todo en cada visita. */
let cache: { hasta: number; horarios: string[] } | null = null;
export async function horariosOcupados(): Promise<string[]> {
  if (cache && cache.hasta > Date.now()) return cache.horarios;
  const ahora = new Date().toISOString();
  const horarios = (await listar()).filter((r) => ocupaHorario(r) && r.horario > ahora).map((r) => r.horario);
  cache = { hasta: Date.now() + 20_000, horarios };
  return horarios;
}

/* ───────── Visitas (solo conteo, sin datos de la persona) ───────── */

function hoy(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function anotarVisita(origen: Origen): Promise<void> {
  exigirBlobEnVercel();
  const ruta = `${VISITAS}${hoy()}/${origen}-${crypto.randomBytes(5).toString('hex')}`;
  if (conBlob) {
    await put(ruta, '1', { access: 'private', contentType: 'text/plain', addRandomSuffix: false });
    return;
  }
  await fs.mkdir(path.dirname(path.join(LOCAL, ruta)), { recursive: true });
  await fs.writeFile(path.join(LOCAL, ruta), '1', 'utf8');
}

/** Visitas de los últimos `dias` días, por origen. */
export async function contarVisitas(dias: number): Promise<Record<Origen, number>> {
  exigirBlobEnVercel();
  const desde = new Date(Date.now() - dias * 86_400_000).toISOString().slice(0, 10);
  const cuenta: Record<Origen, number> = { instagram: 0, directo: 0, otro: 0 };
  for (const ruta of await rutas(VISITAS)) {
    const [dia, archivo] = ruta.split('/');
    if (!dia || !archivo || dia < desde) continue;
    const origen = archivo.split('-')[0] as Origen;
    if (origen in cuenta) cuenta[origen]++;
  }
  return cuenta;
}
