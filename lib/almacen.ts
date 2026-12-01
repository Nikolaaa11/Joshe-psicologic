import 'server-only';
import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';
import type { Inscripcion } from './tipos';

/**
 * Almacén de solicitudes.
 *
 * En Vercel: un archivo por solicitud en un almacén privado de Vercel Blob,
 * cifrado con AES-256-GCM antes de salir del servidor.
 * En desarrollo, sin token de Blob: archivos en .data/ dentro del proyecto.
 */

const PREFIJO = 'inscripciones/';
const DIR_LOCAL = path.join(process.cwd(), '.data', 'inscripciones');

const enVercel = Boolean(process.env.VERCEL);
const conBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export class AlmacenNoConfigurado extends Error {
  constructor(detalle: string) {
    super(`Almacén no configurado: ${detalle}`);
    this.name = 'AlmacenNoConfigurado';
  }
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

function sellar(i: Inscripcion): string {
  const k = clave();
  if (!k) return JSON.stringify({ v: 0, datos: i });
  const iv = crypto.randomBytes(12);
  const cifra = crypto.createCipheriv('aes-256-gcm', k, iv);
  const cuerpo = Buffer.concat([cifra.update(JSON.stringify(i), 'utf8'), cifra.final()]);
  return JSON.stringify({
    v: 1,
    iv: iv.toString('base64'),
    tag: cifra.getAuthTag().toString('base64'),
    datos: cuerpo.toString('base64'),
  });
}

function abrir(crudo: string): Inscripcion {
  const sobre = JSON.parse(crudo) as { v: number; iv?: string; tag?: string; datos: unknown };
  if (sobre.v === 0) return sobre.datos as Inscripcion;
  const k = clave();
  if (!k) throw new AlmacenNoConfigurado('falta DATA_KEY para leer solicitudes cifradas');
  const descifra = crypto.createDecipheriv('aes-256-gcm', k, Buffer.from(sobre.iv!, 'base64'));
  descifra.setAuthTag(Buffer.from(sobre.tag!, 'base64'));
  const claro = Buffer.concat([descifra.update(Buffer.from(sobre.datos as string, 'base64')), descifra.final()]);
  return JSON.parse(claro.toString('utf8')) as Inscripcion;
}

function exigirBlobEnVercel() {
  if (enVercel && !conBlob) throw new AlmacenNoConfigurado('falta conectar el almacén de Vercel Blob');
}

export function idValido(id: string): boolean {
  return /^[a-z0-9]{6,12}-[a-f0-9]{12}$/.test(id);
}

export function nuevoId(): string {
  return `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}`;
}

export async function guardar(i: Inscripcion): Promise<void> {
  exigirBlobEnVercel();
  const sobre = sellar(i);
  if (conBlob) {
    await put(`${PREFIJO}${i.id}.json`, sobre, {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return;
  }
  await fs.mkdir(DIR_LOCAL, { recursive: true });
  await fs.writeFile(path.join(DIR_LOCAL, `${i.id}.json`), sobre, 'utf8');
}

export async function leer(id: string): Promise<Inscripcion | null> {
  if (!idValido(id)) return null;
  exigirBlobEnVercel();
  if (conBlob) {
    const r = await get(`${PREFIJO}${id}.json`, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) return null;
    return abrir(await new Response(r.stream).text());
  }
  try {
    return abrir(await fs.readFile(path.join(DIR_LOCAL, `${id}.json`), 'utf8'));
  } catch {
    return null;
  }
}

export async function borrar(id: string): Promise<void> {
  if (!idValido(id)) return;
  exigirBlobEnVercel();
  if (conBlob) {
    await del(`${PREFIJO}${id}.json`);
    return;
  }
  await fs.rm(path.join(DIR_LOCAL, `${id}.json`), { force: true });
}

async function ids(): Promise<string[]> {
  if (conBlob) {
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const pagina = await list({ prefix: PREFIJO, limit: 1000, cursor });
      for (const b of pagina.blobs) out.push(b.pathname.slice(PREFIJO.length).replace(/\.json$/, ''));
      cursor = pagina.hasMore ? pagina.cursor : undefined;
    } while (cursor);
    return out;
  }
  try {
    const archivos = await fs.readdir(DIR_LOCAL);
    return archivos.filter((a) => a.endsWith('.json')).map((a) => a.replace(/\.json$/, ''));
  } catch {
    return [];
  }
}

/** Todas las solicitudes, la más reciente primero. */
export async function listar(): Promise<Inscripcion[]> {
  exigirBlobEnVercel();
  const todos = (await ids()).filter(idValido);
  const out: Inscripcion[] = [];
  const LOTE = 8;
  for (let n = 0; n < todos.length; n += LOTE) {
    const lote = await Promise.all(
      todos.slice(n, n + LOTE).map((id) =>
        leer(id).catch((e) => {
          console.error('No se pudo leer la solicitud', id, e instanceof Error ? e.message : e);
          return null;
        }),
      ),
    );
    for (const i of lote) if (i) out.push(i);
  }
  return out.sort((a, b) => (a.creada < b.creada ? 1 : -1));
}
