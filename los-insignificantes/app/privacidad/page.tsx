import type { Metadata } from 'next';
import Link from 'next/link';
import { Marca } from '@/components/Marca';
import { hayCal, sitio } from '@/lib/sitio';

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: 'Qué datos guardamos cuando reservas una entrevista, dónde, quién los ve y por cuánto tiempo.',
  alternates: { canonical: '/privacidad' },
};

export default function Privacidad() {
  const instagram = `https://www.instagram.com/${sitio.instagram}/`;
  const hayCorreo = Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_FROM);
  return (
    <>
      <header className="cabecera">
        <div className="pagina cabecera__fila">
          <Link href="/" className="cabecera__marca">
            <Marca />
          </Link>
          <Link className="cabecera__reservar" href="/#reservar">
            Reservar
          </Link>
        </div>
      </header>

      <main id="contenido" className="pagina legal">
        <h1>Aviso de privacidad</h1>
        <p className="menor">Última actualización: 4 de diciembre de 2026</p>

        <h2>En pocas palabras</h2>
        <p className="ensayo">
          Para reservar una entrevista te pedimos lo mínimo: un nombre y cómo escribirte. Lo guardamos cifrado, lo vemos
          solo nosotros y lo borramos si no llegamos a trabajar juntos.
        </p>

        <h2>Quiénes somos</h2>
        <p>
          Los responsables de tus datos somos Bautista Squire y José Ignacio Abarca Fuentealba, psicólogos, con base
          en {sitio.ciudad}, España. Para cualquier cosa relacionada con tus datos puedes escribirnos{' '}
          {sitio.email ? (
            <>
              a <a href={`mailto:${sitio.email}`}>{sitio.email}</a> o
            </>
          ) : null}{' '}
          por mensaje directo en{' '}
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            @{sitio.instagram}
          </a>
          .
        </p>

        <h2>Qué guardamos</h2>
        <ul>
          <li>Tu nombre y tu correo.</li>
          <li>Tu número de WhatsApp, si decides darlo.</li>
          <li>El horario que eliges, con quién prefieres la entrevista y tu zona horaria.</li>
          <li>Una línea sobre qué te trae, si decides escribirla.</li>
          <li>Si has llegado desde Instagram, desde otro sitio o directamente.</li>
        </ul>

        <h2>Qué no pedimos</h2>
        <p>
          No pedimos diagnósticos, antecedentes, medicación ni nada de tu historia. El campo «qué te trae» es opcional y
          de una sola línea a propósito: lo que haya que contar se cuenta en la entrevista, no en un formulario.
        </p>

        <h2>Para qué</h2>
        <p>
          Para escribirte, confirmar el horario y hacer la primera entrevista. Nada más: no enviamos publicidad, no
          compartimos tus datos con nadie y no elaboramos perfiles.
        </p>

        <h2>Con qué permiso</h2>
        <p>
          Con tu consentimiento, que das al marcar la casilla antes de enviar. Puedes retirarlo cuando quieras
          escribiéndonos, y borramos tus datos.
        </p>

        <h2>Dónde se guardan y quién los ve</h2>
        <p>
          Cada reserva se cifra antes de guardarse, en servidores de Vercel ubicados en la Unión Europea (Fráncfort).
          Solo se puede leer desde un panel con contraseña al que entramos nosotros dos. Quien nos ayuda con el
          mantenimiento técnico del sitio puede acceder a los sistemas, con deber de confidencialidad.
        </p>
        {hayCorreo && (
          <p>
            Los correos automáticos de confirmación y de recordatorio salen a través de Resend, un servicio de envío
            que procesa tu nombre, tu correo y el horario solo para entregarlos. Puede tratar esos datos fuera del
            Espacio Económico Europeo, con las garantías que exige la normativa.
          </p>
        )}
        {hayCal && (
          <p>
            La agenda funciona con Cal.com, que procesa tu nombre, tu correo y el horario para mostrar la
            disponibilidad y enviarte la confirmación y el recordatorio. Cal.com puede tratar esos datos fuera del
            Espacio Económico Europeo, con las garantías que exige la normativa.
          </p>
        )}

        <h2>Cuánto tiempo</h2>
        <p>
          Si no llegamos a trabajar juntos, borramos tus datos a los seis meses de tu reserva, o antes si nos lo pides.
          Si empezamos un tratamiento, pasan a formar parte de tu historia clínica y se conservan el tiempo que exige
          la ley.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso u oponerte, y llevártelos en un formato
          que puedas usar. Te respondemos en un mes como máximo. Si crees que no lo hemos resuelto bien, puedes reclamar ante
          la Agencia Española de Protección de Datos (aepd.es).
        </p>

        <h2>Visitas al sitio</h2>
        <p>
          Contamos cuántas visitas llegan y si vienen de Instagram, para saber si la cuenta está funcionando. Es solo un
          número: no guardamos tu dirección IP ni nada que te identifique, y no usamos cookies de seguimiento ni de
          publicidad.
        </p>

        <h2>Urgencias</h2>
        <p>
          Este sitio no es un servicio de urgencias. Si estás en riesgo ahora, llama al 112 o al 024 en España, o al
          número de emergencias de tu país.
        </p>
      </main>

      <footer className="pie">
        <div className="pagina pie__fila">
          <div className="firma">
            <Marca />
            <span>{sitio.bajada}</span>
          </div>
          <ul className="pie__enlaces">
            <li>
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                Instagram: @{sitio.instagram}
              </a>
            </li>
            <li>
              <Link href="/">Volver al inicio</Link>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
