import { NextResponse } from 'next/server';
import { listar } from '@/lib/almacen';
import { haySesion } from '@/lib/sesion';
import { ANALISTA_NOMBRE, ESTADO_NOMBRE, ORIGEN_NOMBRE } from '@/lib/tipos';

export const runtime = 'nodejs';

function celda(v: string): string {
  // Evita que una hoja de cálculo interprete el contenido como fórmula.
  const seguro = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${seguro.replace(/"/g, '""')}"`;
}

/**
 * Registro para hoja de cálculo. A propósito no incluye el motivo ni las notas:
 * lo que sale del panel es solo lo necesario para contar y coordinar.
 */
export async function GET() {
  if (!(await haySesion())) {
    return NextResponse.json({ ok: false, mensaje: 'La sesión ha terminado. Vuelve a entrar.' }, { status: 401 });
  }
  const filas = await listar();
  const cabecera = ['Fecha de la solicitud', 'Estado', 'Origen', 'Vía', 'Con quién', 'Horario (UTC)', 'Zona horaria', 'Nombre', 'Correo', 'Teléfono'];
  const lineas = filas.map((r) =>
    [
      r.creada,
      ESTADO_NOMBRE[r.estado],
      ORIGEN_NOMBRE[r.origen],
      r.via === 'cal' ? 'Cal.com' : 'Formulario',
      r.con ? ANALISTA_NOMBRE[r.con] : 'Indistinto',
      r.horario,
      r.zonaHoraria,
      r.nombre,
      r.contacto,
      r.telefono,
    ]
      .map((v) => celda(v ?? ''))
      .join(','),
  );
  const csv = '﻿' + [cabecera.map(celda).join(','), ...lineas].join('\r\n');
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="registro-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
