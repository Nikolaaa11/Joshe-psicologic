import { NextResponse } from 'next/server';
import { listar } from '@/lib/almacen';
import { haySesion } from '@/lib/sesion';
import { ESTADO_NOMBRE, HORARIO_NOMBRE, ORIGEN_NOMBRE, PARA_QUIEN_NOMBRE, TEMA_NOMBRE } from '@/lib/tipos';

export const runtime = 'nodejs';

function celda(v: string): string {
  // Evita que una hoja de cálculo interprete el contenido como fórmula.
  const seguro = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${seguro.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await haySesion())) {
    return NextResponse.json({ ok: false, mensaje: 'Tu sesión terminó. Vuelve a entrar.' }, { status: 401 });
  }
  const filas = await listar();
  const cabecera = [
    'Fecha', 'Estado', 'Nombre', 'Correo', 'Teléfono', 'Para quién', 'Horarios',
    'Contactar por', 'Zona horaria', 'Origen', 'Enlace de recomendación', 'Temas',
    'Hora propuesta (UTC)', 'Motivo', 'Notas',
  ];
  const lineas = filas.map((i) =>
    [
      i.creada,
      ESTADO_NOMBRE[i.estado],
      i.nombre,
      i.email,
      i.telefono,
      PARA_QUIEN_NOMBRE[i.paraQuien],
      i.horarios.map((h) => HORARIO_NOMBRE[h]).join(', '),
      i.contacto === 'whatsapp' ? 'WhatsApp' : 'Correo',
      i.zonaHoraria,
      i.origen ? ORIGEN_NOMBRE[i.origen] : '',
      i.ref,
      (i.temas ?? []).map((t) => TEMA_NOMBRE[t]).join(', '),
      i.propuesta ?? '',
      i.motivo,
      i.notas,
    ]
      .map((v) => celda(v ?? ''))
      .join(','),
  );
  const csv = '﻿' + [cabecera.map(celda).join(','), ...lineas].join('\r\n');
  const fecha = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="solicitudes-${fecha}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
