import Link from 'next/link';
import { enlaceWhatsApp, site } from '@/lib/site';
import { Marca } from './Iconos';

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <p className="pie__emergencia">
          <strong>Si es una emergencia.</strong> Esta consulta no atiende urgencias. En España llama al 024 o al 112. En
          Chile, al *4141 o al 131. O acude al servicio de urgencias más cercano.
        </p>

        <div className="pie__rejilla">
          <div>
            <p className="marca marca--pie">
              <Marca />
              <span>{site.nombreCompleto}</span>
            </p>
            <p className="pie__texto">Psicólogo. {site.descriptor} en español, desde {site.ciudad}.</p>
          </div>

          <div>
            <h2 className="pie__titulo">Contacto</h2>
            <ul className="pie__lista">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {enlaceWhatsApp && (
                <li>
                  <a href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link href="/#solicitud">Pedir una primera sesión</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="pie__titulo">Páginas</h2>
            <ul className="pie__lista">
              <li>
                <Link href="/recursos">Recursos</Link>
              </li>
              <li>
                <Link href="/privacidad">Privacidad</Link>
              </li>
              <li>
                <Link href="/aviso-legal">Aviso legal</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="pie__base">
          © {new Date().getFullYear()} {site.nombreCompleto}
        </p>
      </div>
    </footer>
  );
}
