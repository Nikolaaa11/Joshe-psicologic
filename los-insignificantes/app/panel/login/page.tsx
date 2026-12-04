import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Marca } from '@/components/Marca';
import { haySesion, panelConfigurado } from '@/lib/sesion';
import { Entrar } from './Entrar';
import '../panel.css';

export const metadata: Metadata = { title: 'Entrar', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Login() {
  if (await haySesion()) redirect('/panel');
  return (
    <div className="entrada-panel">
      <div className="hoja entrada-panel__caja">
        <Marca />
        <h1>Registro</h1>
        {panelConfigurado() ? (
          <Entrar />
        ) : (
          <p role="alert">El panel todavía no está configurado. Faltan ADMIN_PASSWORD y SESSION_SECRET en Vercel.</p>
        )}
      </div>
    </div>
  );
}
