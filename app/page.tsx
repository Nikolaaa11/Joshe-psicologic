import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import escritorio from '@/assets/escritorio.jpg';
import sillon from '@/assets/sillon.jpg';
import ventanaAncha from '@/assets/ventana-ancha.jpg';
import ventana from '@/assets/ventana.jpg';
import { BarraMovil } from '@/components/BarraMovil';
import { Cabecera } from '@/components/Cabecera';
import { Compartir } from '@/components/Compartir';
import { Formulario } from '@/components/Formulario';
import { IconoCandado, IconoLibro, IconoPalabra, IconoPersonas, IconoVideo } from '@/components/Iconos';
import { Motivos } from '@/components/Motivos';
import { Pie } from '@/components/Pie';
import { Relojes } from '@/components/Reloj';
import { Reservas } from '@/components/Reservas';
import { Trayectoria } from '@/components/Trayectoria';
import { enlaceWhatsApp, hechos, pasos, preguntas, site } from '@/lib/site';

const TITULAR = 'Un espacio para poner en palabras lo que pesa.';
const ALT_PORTADA = 'Fachada de un edificio de Barcelona al anochecer, con una sola ventana encendida.';

function datosEstructurados() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${site.url}/#jose-ignacio`,
        name: site.nombreCompleto,
        jobTitle: 'Psicólogo',
        url: site.url,
        email: `mailto:${site.email}`,
        knowsLanguage: ['es', 'en'],
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Autónoma de Chile' },
        address: { '@type': 'PostalAddress', addressLocality: 'Barcelona', addressCountry: 'ES' },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#consulta`,
        name: `Consulta de psicoterapia online de ${site.nombre}`,
        url: site.url,
        image: `${site.url}/og.jpg`,
        description: site.descripcion,
        founder: { '@id': `${site.url}/#jose-ignacio` },
        availableLanguage: 'es',
        serviceType: 'Psicoterapia individual online',
      },
      {
        '@type': 'FAQPage',
        mainEntity: preguntas.map((p) => ({
          '@type': 'Question',
          name: p.q,
          acceptedAnswer: { '@type': 'Answer', text: p.a },
        })),
      },
    ],
  };
}

/** Portada con dirección de arte: foto ancha en pantallas grandes, vertical en el móvil. */
function FotoPortada() {
  const comun = { alt: ALT_PORTADA, priority: true, quality: 80 } as const;
  const {
    props: { srcSet: ancha },
  } = getImageProps({ ...comun, src: ventanaAncha, sizes: '(max-width: 1240px) 100vw, 1200px' });
  const {
    props: { srcSet: alta, ...img },
  } = getImageProps({ ...comun, src: ventana, sizes: '100vw' });

  return (
    <picture>
      <source media="(min-width: 700px)" srcSet={ancha} sizes="(max-width: 1240px) 100vw, 1200px" />
      <source srcSet={alta} sizes="100vw" />
      <img {...img} alt={ALT_PORTADA} />
    </picture>
  );
}

export default function Inicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()).replace(/</g, '\\u003c') }}
      />
      <Cabecera />

      <main id="contenido">
        {/* Portada */}
        <section className="portada" aria-labelledby="titular">
          <div className="contenedor">
            <div className="portada__texto">
              <h1 id="titular" className="titular dicho" aria-label={TITULAR}>
                {TITULAR.split(' ').map((palabra, i) => (
                  <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>
                    {palabra}{' '}
                  </span>
                ))}
              </h1>
              <div className="portada__despues">
                <p className="entrada">
                  Psicoterapia online en español con {site.nombre}, psicólogo. Para adolescentes y adultos, por
                  videollamada, desde {site.ciudad}.
                </p>
                <div className="portada__acciones">
                  <Link className="btn btn--primario btn--grande" href="#solicitud">
                    Pedir una primera sesión
                  </Link>
                  <Link className="btn btn--texto btn--grande" href="#como-trabajo">
                    Ver cómo trabajo
                  </Link>
                </div>
              </div>
            </div>

            <div className="portada__marco">
              <FotoPortada />
              <div className="vidrio">
                <Relojes className="relojes relojes--vidrio" />
              </div>
            </div>

            <ul className="hechos">
              {hechos.map((h) => (
                <li key={h.dato}>
                  <strong>{h.dato}</strong>
                  <span>{h.detalle}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Motivos de consulta, en palabras de quien consulta */}
        <section className="seccion seccion--gris" id="motivos" aria-labelledby="t-motivos">
          <div className="contenedor">
            <div className="encabezado aparece">
              <h2 id="t-motivos">Casi nadie llega diciendo «tengo ansiedad».</h2>
              <p className="entrada">
                Se llega con frases como estas. Elige la que más se parezca a lo que te pasa.
              </p>
            </div>
            <Motivos />
          </div>
        </section>

        {/* Cómo trabajo */}
        <section className="seccion" id="como-trabajo" aria-labelledby="t-trabajo">
          <div className="contenedor">
            <div className="encabezado aparece">
              <h2 id="t-trabajo">Parto de lo que dices, no de una receta.</h2>
            </div>

            <div className="bento">
              <article className="tesela tesela--enfoque aparece">
                <span className="tesela__icono">
                  <IconoPalabra />
                </span>
                <h3>
                  Escucho lo que dices.{' '}
                  <span className="tenue">Y también lo que se repite, lo que se evita y lo que cuesta nombrar.</span>
                </h3>
                <p>
                  Trabajo desde un enfoque integral con perspectiva psicoanalítica. Las sesiones no siguen un guion:
                  hablas de lo que te ocupa y desde ahí vamos entendiendo juntos qué te pasa y qué quieres hacer con
                  eso.
                </p>
              </article>

              <div className="tesela tesela--foto aparece">
                <Image
                  src={sillon}
                  alt="Un sillón azul junto a una lámpara encendida y una ventana con vista a los tejados de Barcelona al anochecer."
                  fill
                  placeholder="blur"
                  sizes="(max-width: 860px) 100vw, 400px"
                />
              </div>

              <article className="tesela tesela--noche aparece">
                <span className="tesela__icono">
                  <IconoVideo />
                </span>
                <h3>Por videollamada, donde estés.</h3>
                <p>Yo atiendo desde {site.ciudad}. El día y la hora se coordinan según tu zona horaria.</p>
                <Relojes />
              </article>

              <article className="tesela tesela--chica aparece">
                <span className="tesela__icono">
                  <IconoCandado />
                </span>
                <h3>Confidencial.</h3>
                <p>Lo que hablamos en sesión está protegido por el secreto profesional.</p>
              </article>

              <article className="tesela tesela--media aparece">
                <span className="tesela__icono">
                  <IconoPersonas />
                </span>
                <h3>Adolescentes y adultos.</h3>
                <p>
                  Adapto la forma de trabajar a cada persona. Con adolescentes, converso con su familia cuando hace
                  falta.
                </p>
              </article>

              <article className="tesela tesela--media aparece">
                <span className="tesela__icono">
                  <IconoLibro />
                </span>
                <h3>Formación continua y supervisión clínica.</h3>
                <p>
                  Curso el Máster en Actuación Clínica en Psicoanálisis y Psicopatología de la Universitat de
                  Barcelona.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Los pasos */}
        <section className="seccion seccion--gris" aria-labelledby="t-pasos">
          <div className="contenedor">
            <div className="encabezado aparece">
              <h2 id="t-pasos">Empezar es más simple de lo que parece.</h2>
              <p className="entrada">Cuatro pasos desde tu primer mensaje.</p>
            </div>
            <ol className="pasos aparece">
              {pasos.map((p) => (
                <li key={p.titulo}>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sobre mí */}
        <section className="seccion seccion--sobre" id="sobre-mi" aria-labelledby="t-sobre">
          <div className="contenedor">
            <div className="sobre">
              <div className="sobre__foto aparece">
                <Image
                  src={escritorio}
                  alt="Un escritorio al anochecer con una lámpara encendida, un cuaderno, una taza de té, audífonos y un portátil abierto."
                  fill
                  placeholder="blur"
                  sizes="(max-width: 860px) 100vw, 520px"
                />
              </div>
              <div className="sobre__texto aparece">
                <h2 id="t-sobre">Quién te va a escuchar.</h2>
                <p className="entrada">
                  Soy {site.nombre}, psicólogo titulado en la Universidad Autónoma de Chile en 2018.
                </p>
                <p>
                  Llevo más de cinco años acompañando a personas en contextos muy distintos: colegios, salud pública,
                  programas comunitarios y mi consulta particular, que atiendo online desde 2022.
                </p>
                <p>
                  Hoy vivo en Barcelona. Curso un máster en psicoanálisis en la Universitat de Barcelona y trabajo con
                  adolescentes en un hospital de día.
                </p>
                <p>
                  Haber trabajado con familias, escuelas y equipos de salud me enseñó que nadie llega solo con su
                  problema: llega con su historia, su entorno y sus maneras de arreglárselas. Eso es lo que escucho.
                </p>
              </div>
            </div>
          </div>
          <Trayectoria />
        </section>

        {/* Preguntas frecuentes */}
        <section className="seccion seccion--linea" id="preguntas" aria-labelledby="t-preguntas">
          <div className="contenedor dos-columnas">
            <div className="aparece">
              <h2 id="t-preguntas">Lo que suelen preguntarme antes de empezar.</h2>
            </div>
            <div className="preguntas">
              {preguntas.map((p) => (
                <details key={p.q} className="pregunta">
                  <summary>
                    <span>{p.q}</span>
                    <span className="signo" aria-hidden="true" />
                  </summary>
                  <p>{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Solicitud de primera sesión */}
        <section className="seccion seccion--gris solicitud" id="solicitud" aria-labelledby="t-solicitud">
          <div className="contenedor">
            <div className="encabezado encabezado--centro">
              <h2 id="t-solicitud">Pide tu primera sesión.</h2>
              <p className="entrada">Cuatro pasos breves. No necesitas tenerlo claro para empezar.</p>
            </div>

            <Formulario />

            <ul className="garantias">
              <li>Te respondo yo, personalmente.</li>
              <li>Tus datos se guardan cifrados.</li>
              <li>Sin compromiso de continuar.</li>
            </ul>

            {site.reservas && <Reservas url={site.reservas} />}

            {enlaceWhatsApp && (
              <p className="directo">
                ¿Prefieres escribir directo?{' '}
                <a href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer">
                  Escríbeme por WhatsApp
                </a>
                .
              </p>
            )}

            <p className="urgencia">
              <strong>Este formulario no es para urgencias.</strong> Si estás en riesgo ahora, llama al 024 o al 112 en
              España, al *4141 o al 131 en Chile, o acude al servicio de urgencias más cercano.
            </p>

            <div className="compartir">
              <div>
                <h2>¿Pensaste en alguien mientras leías?</h2>
                <p>A veces lo más difícil es dar el primer paso. Puedes enviarle esta página.</p>
              </div>
              <Compartir url={site.url} />
            </div>
          </div>
        </section>
      </main>

      <Pie />
      <BarraMovil whatsapp={enlaceWhatsApp} />
    </>
  );
}
