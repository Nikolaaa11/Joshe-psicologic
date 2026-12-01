import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { listar } from '@/lib/almacen';
import { haySesion } from '@/lib/sesion';
import { site } from '@/lib/site';
import type { Inscripcion } from '@/lib/tipos';
import { PanelSolicitudes } from './PanelSolicitudes';
import './panel.css';

export const metadata: Metadata = {
  title: 'Panel de solicitudes',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function Panel() {
  if (!(await haySesion())) redirect('/panel/login');

  let solicitudes: Inscripcion[] = [];
  let problema = '';
  try {
    solicitudes = await listar();
  } catch (e) {
    console.error('No se pudieron leer las solicitudes', e instanceof Error ? e.message : e);
    problema = e instanceof Error ? e.message : 'No se pudieron leer las solicitudes.';
  }

  return <PanelSolicitudes iniciales={solicitudes} problema={problema} urlSitio={site.url} />;
}
