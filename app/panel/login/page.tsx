import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { haySesion, panelConfigurado } from '@/lib/sesion';
import { Entrar } from './Entrar';
import '../panel.css';

export const metadata: Metadata = {
  title: 'Entrar al panel',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function Login() {
  if (await haySesion()) redirect('/panel');
  return (
    <div className="entrada-panel">
      <div className="entrada-panel__caja">
        <h1>Panel de solicitudes</h1>
        {panelConfigurado() ? (
          <Entrar />
        ) : (
          <p role="alert">
            El panel todavía no está configurado. Faltan las variables ADMIN_PASSWORD y SESSION_SECRET en Vercel.
          </p>
        )}
      </div>
    </div>
  );
}
