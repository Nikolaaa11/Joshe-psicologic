import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { haySesion } from '@/lib/sesion';
import { Placas } from './Placas';
import '../panel.css';

export const metadata: Metadata = { title: 'Imágenes', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function PaginaPlacas() {
  if (!(await haySesion())) redirect('/panel/login');
  return <Placas />;
}
