import Link from 'next/link';
import { site } from '@/lib/site';

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__rejilla">
        <div>
          <p className="marca marca--pie">
            <span className="marca__nombre">{site.nombreCompleto}</span>
            <span className="marca__oficio">Psicólogo. {site.descriptor} en español.</span>
          </p>
        </div>

        <div>
          <h2 className="pie__titulo">Contacto</h2>
          <ul className="pie__lista">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.whatsapp && (
              <li>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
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

        <div>
          <h2 className="pie__titulo">Si es una emergencia</h2>
          <p className="pie__texto">
            Esta consulta no atiende urgencias. En España llama al 024 o al 112. En Chile, al *4141 o al 131. O acude
            al servicio de urgencias más cercano.
          </p>
        </div>
      </div>
      <div className="contenedor pie__base">
        <p>
          © {new Date().getFullYear()} {site.nombreCompleto}
        </p>
        <p>Atención online desde {site.ciudad}</p>
      </div>
    </footer>
  );
}
