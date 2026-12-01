import 'server-only';
import { site } from './site';

/**
 * Aviso opcional por correo cuando llega una solicitud.
 * Solo se activa si existen RESEND_API_KEY y NOTIFY_EMAIL.
 * El correo no lleva datos de la persona: solo avisa que hay algo nuevo en el panel.
 */
export async function avisarNuevaSolicitud(): Promise<void> {
  const llave = process.env.RESEND_API_KEY;
  const para = process.env.NOTIFY_EMAIL;
  if (!llave || !para) return;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${llave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || 'Consulta <onboarding@resend.dev>',
        to: [para],
        subject: 'Nueva solicitud de primera sesión',
        text: `Llegó una nueva solicitud de primera sesión.\n\nPuedes verla en el panel: ${site.url}/panel\n`,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) console.error('Aviso por correo rechazado', r.status);
  } catch (e) {
    console.error('No se pudo enviar el aviso por correo', e instanceof Error ? e.message : e);
  }
}
