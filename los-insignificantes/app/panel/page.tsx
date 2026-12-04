import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { contarVisitas, listar } from '@/lib/almacen';
import { haySesion } from '@/lib/sesion';
import type { Origen, Reserva } from '@/lib/tipos';
import { PanelRegistro } from './PanelRegistro';
import './panel.css';

export const metadata: Metadata = { title: 'Registro', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const DIAS = 30;

export default async function Panel() {
  if (!(await haySesion())) redirect('/panel/login');

  let reservas: Reserva[] = [];
  let visitas: Record<Origen, number> = { instagram: 0, directo: 0, otro: 0 };
  let problema = '';
  try {
    [reservas, visitas] = await Promise.all([listar(), contarVisitas(DIAS)]);
  } catch (e) {
    console.error('No se pudo leer el registro', e instanceof Error ? e.message : e);
    problema = e instanceof Error ? e.message : 'No se ha podido leer el registro.';
  }

  return <PanelRegistro iniciales={reservas} visitas={visitas} dias={DIAS} problema={problema} />;
}
