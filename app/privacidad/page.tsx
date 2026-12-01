import type { Metadata } from 'next';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos se recogen en este sitio, para qué se usan y cómo pedir que se eliminen.',
  alternates: { canonical: '/privacidad' },
};

export default function Privacidad() {
  return (
    <>
      <Cabecera solida />
      <main id="contenido" className="interior">
        <div className="contenedor">
          <div className="interior__cuerpo">
            <h1>Política de privacidad</h1>
            <p className="interior__meta">Última actualización: 1 de diciembre de 2026</p>
            <div className="prosa">
              <h2>Quién es responsable de tus datos</h2>
              <p>
                {site.nombreCompleto}, psicólogo, con domicilio en {site.ciudad}, España. Puedes escribirme a{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a> por cualquier asunto relacionado con tus datos.
              </p>

              <h2>Qué datos recojo</h2>
              <p>Solo los que escribes en el formulario de solicitud de primera sesión:</p>
              <ul>
                <li>Nombre y correo electrónico.</li>
                <li>Teléfono o WhatsApp, si decides darlo.</li>
                <li>Para quién es la consulta, tus horarios preferidos y cómo prefieres que te responda.</li>
                <li>El motivo de consulta, si decides contarlo.</li>
                <li>Cómo llegaste al sitio, si decides decirlo, y tu zona horaria para coordinar la hora.</li>
                <li>
                  Si entraste por un enlace de recomendación, el nombre de ese enlace, para saber quién te derivó.
                </li>
              </ul>
              <p>
                El motivo de consulta puede incluir información sobre tu salud. Es un campo opcional: no necesitas
                completarlo para pedir una sesión.
              </p>

              <h2>Para qué los uso</h2>
              <p>
                Únicamente para responder a tu solicitud y coordinar una primera sesión. No envío publicidad, no cedo
                tus datos a terceros y no los uso para crear perfiles.
              </p>

              <h2>Con qué base legal</h2>
              <p>
                Tu consentimiento, que das al marcar la casilla del formulario. Puedes retirarlo cuando quieras
                escribiéndome por correo.
              </p>

              <h2>Dónde y cómo se guardan</h2>
              <p>
                Cada solicitud se cifra antes de guardarse y solo es legible desde un panel protegido con contraseña.
                El sitio está alojado en Vercel Inc., que actúa como encargado del tratamiento y puede procesar datos
                fuera del Espacio Económico Europeo con las garantías que exige la normativa.
              </p>

              <h2>Cuánto tiempo se conservan</h2>
              <p>
                Si no llegamos a trabajar juntos, elimino tu solicitud en un plazo máximo de doce meses. Si iniciamos
                un proceso terapéutico, tus datos pasan a formar parte de tu historia clínica y se conservan durante
                el tiempo que exige la ley.
              </p>

              <h2>Tus derechos</h2>
              <p>
                Puedes pedirme acceder a tus datos, corregirlos, eliminarlos, limitar su uso u oponerte a él, y
                recibirlos en un formato que puedas llevarte. Escríbeme a{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a> y te responderé en un plazo máximo de un mes. Si
                consideras que no he atendido bien tu solicitud, puedes reclamar ante la Agencia Española de
                Protección de Datos (aepd.es).
              </p>

              <h2>Cookies y analítica</h2>
              <p>
                Este sitio no usa cookies de publicidad ni de seguimiento. La única cookie existente es la que
                mantiene abierta la sesión del panel privado, y no se instala en el navegador de quienes visitan el
                sitio.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Pie />
    </>
  );
}
