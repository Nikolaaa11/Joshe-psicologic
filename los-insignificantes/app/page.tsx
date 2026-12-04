import Link from 'next/link';
import { AgendaCal } from '@/components/AgendaCal';
import { Formulario } from '@/components/Formulario';
import { Marca } from '@/components/Marca';
import { Visita } from '@/components/Visita';
import { equipo, hayCal, ideas, preguntas, sitio } from '@/lib/sitio';

function datosEstructurados() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: sitio.nombre,
    url: sitio.url,
    description: sitio.descripcion,
    slogan: sitio.bajada,
    availableLanguage: 'es',
    areaServed: 'Online',
    sameAs: [`https://www.instagram.com/${sitio.instagram}/`],
  };
}

export default function Inicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()).replace(/</g, '\\u003c') }}
      />
      <Visita />

      <header className="cabecera">
        <div className="pagina cabecera__fila">
          <Link href="/" className="cabecera__marca">
            <Marca />
          </Link>
          <Link className="cabecera__reservar" href="#reservar">
            Reservar
          </Link>
        </div>
      </header>

      <main id="contenido">
        {/* Portada */}
        <section className="portada pagina" aria-labelledby="lema">
          <h1 id="lema" className="lema" aria-label={sitio.lema}>
            <span aria-hidden="true">
              Nada de lo que dices es{' '}
              <span className="juego">
                <span className="juego__in">in</span>
                <span className="juego__barra">/</span>significante
              </span>
              <span className="punto" />
            </span>
          </h1>
          <div className="portada__pie">
            <p className="bajada">{sitio.bajada}</p>
            <p className="portada__quienes">
              Bautista y Nacho, psicólogos. Desde {sitio.ciudad}, atención online.
            </p>
            <div className="portada__acciones">
              <Link className="boton" href="#reservar">
                Reservar una primera entrevista
              </Link>
              <Link className="enlace" href="#como-trabajamos">
                Cómo trabajamos
              </Link>
            </div>
          </div>
        </section>

        {/* Lo que parece no importar */}
        <section className="seccion pagina con-margen" aria-labelledby="t-nombre">
          <div className="columna">
            <h2 id="t-nombre">Lo que parece no importar</h2>
            <p className="ensayo">
              Freud construyó el psicoanálisis a partir de lo que nadie tomaba en serio: el lapsus, el olvido de un
              nombre, el chiste, el resto de un sueño. Lo insignificante es justo donde aparece el sujeto.
            </p>
            <p className="ensayo">
              Mucha gente llega a consulta sintiéndose insignificante. El nombre la invita sin darle la razón.
            </p>
          </div>
          <aside className="nota" aria-label="Nota sobre el nombre">
            <p>
              <span className="nota__marca" aria-hidden="true" />
              «In-significante» lleva dentro la palabra central de Lacan. Para quien la conoce es un guiño; para quien
              no, suena bien de todos modos.
            </p>
          </aside>
        </section>

        {/* Lo que pensamos */}
        <section className="tinta" aria-labelledby="t-ideas">
          <div className="pagina seccion">
            <h2 id="t-ideas">Lo que pensamos</h2>
            <ul className="ideas">
              {ideas.map((i) => (
                <li key={i.tesis}>
                  <h3>{i.tesis}</h3>
                  <p>{i.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section className="seccion pagina con-margen" id="como-trabajamos" aria-labelledby="t-como">
          <div className="columna">
            <h2 id="t-como">Cómo trabajamos</h2>
            <p className="ensayo">Atendemos online, por videollamada y en español. Se empieza por una primera entrevista.</p>
            <dl className="preguntas">
              {preguntas.map((p) => (
                <div key={p.q}>
                  <dt>{p.q}</dt>
                  <dd>{p.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="nota" aria-label="Para empezar">
            <p>
              <span className="nota__marca" aria-hidden="true" />
              Para empezar: eliges un horario, te escribimos nosotros y nos vemos por videollamada.
            </p>
          </aside>
        </section>

        {/* Quiénes somos */}
        <section className="seccion pagina con-margen" aria-labelledby="t-quienes">
          <div className="columna">
            <h2 id="t-quienes">Quiénes somos</h2>
            <p className="ensayo">
              Somos Bautista, de Argentina, y Nacho, de Chile: psicólogos de orientación psicoanalítica.
            </p>
            <p>
              Nos conocimos en Barcelona cursando el Máster en Actuación Clínica en Psicoanálisis y Psicopatología de la
              Universidad de Barcelona.
            </p>
            <p>
              Mientras estudiamos trabajamos de lo que sea: con niños autistas en la piscina, de camareros, de barman,
              en un colegio, en una tienda. No lo escondemos, porque es parte de lo que somos: dos migrantes que piensan
              lo humano desde dentro de la vida cotidiana.
            </p>
            <dl className="preguntas">
              {equipo.map((e) => (
                <div key={e.nombre}>
                  <dt>{e.nombre}</dt>
                  <dd>{e.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="nota" aria-label="Instagram">
            <p>
              <span className="nota__marca" aria-hidden="true" />
              Escribimos en Instagram, en{' '}
              <a href={`https://www.instagram.com/${sitio.instagram}/`} target="_blank" rel="noopener noreferrer">
                @{sitio.instagram}
              </a>
              . Una idea cada vez.
            </p>
          </aside>
        </section>

        {/* Reservar */}
        <section className="seccion reservar" id="reservar" aria-labelledby="t-reservar">
          <div className="pagina">
            <div className="columna">
              <h2 id="t-reservar">Reserva una primera entrevista</h2>
              <p className="ensayo">
                Elige un horario y déjanos cómo escribirte. Después te contactamos nosotros, en persona.
              </p>
            </div>

            {hayCal ? <AgendaCal enlaces={sitio.cal} /> : <Formulario />}

            <p className="urgencia">
              <strong>Esto no es un servicio de urgencias.</strong> Si estás en riesgo ahora, llama al 112 o al 024 en
              España, o al número de emergencias de tu país, o acude a las urgencias más cercanas.
            </p>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="pagina pie__fila">
          <div className="firma">
            <Marca />
            <span>{sitio.bajada}</span>
          </div>
          <ul className="pie__enlaces">
            <li>
              <a href={`https://www.instagram.com/${sitio.instagram}/`} target="_blank" rel="noopener noreferrer">
                Instagram: @{sitio.instagram}
              </a>
            </li>
            {sitio.email && (
              <li>
                <a href={`mailto:${sitio.email}`}>{sitio.email}</a>
              </li>
            )}
            <li>
              <Link href="/privacidad">Aviso de privacidad</Link>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
