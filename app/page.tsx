import Image from 'next/image';
import Link from 'next/link';
import escritorio from '@/assets/escritorio.jpg';
import sillon from '@/assets/sillon.jpg';
import ventana from '@/assets/ventana.jpg';
import { Cabecera } from '@/components/Cabecera';
import { Compartir } from '@/components/Compartir';
import { Formulario } from '@/components/Formulario';
import { Pie } from '@/components/Pie';
import { RelojDoble, RelojLinea } from '@/components/Reloj';
import { enlaceWhatsApp, motivos, pasos, preguntas, site, trayectoria } from '@/lib/site';

const TITULAR = 'Un espacio para poner en palabras lo que pesa.';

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
          <div className="portada__foto">
            <Image
              src={ventana}
              alt="Fachada de un edificio de Barcelona al anochecer, con una sola ventana encendida."
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 860px) 100vw, 52vw"
            />
          </div>
          <div className="portada__texto contenedor">
            <div className="portada__bloque">
              <h1 id="titular" className="dicho" aria-label={TITULAR}>
                {TITULAR.split(' ').map((palabra, i) => (
                  <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>
                    {palabra}{' '}
                  </span>
                ))}
              </h1>
              <div className="portada__despues">
                <p className="entrada">
                  Soy {site.nombre}, psicólogo. Acompaño a adolescentes y adultos en psicoterapia individual por
                  videollamada, en español, desde {site.ciudad}.
                </p>
                <div className="portada__acciones">
                  <Link className="btn btn--luz" href="#solicitud">
                    Pedir una primera sesión
                  </Link>
                  <Link className="enlace-claro" href="#como-trabajo">
                    Ver cómo trabajo
                  </Link>
                </div>
                <RelojLinea />
              </div>
            </div>
          </div>
        </section>

        {/* Motivos de consulta, en palabras de quien consulta */}
        <section className="seccion seccion--bruma" id="motivos" aria-labelledby="t-motivos">
          <div className="contenedor">
            <div className="encabezado">
              <h2 id="t-motivos">Casi nadie llega diciendo «tengo ansiedad».</h2>
              <p className="entrada">
                Se llega con frases como estas. Si alguna se parece a lo que te pasa, es un buen punto de partida.
              </p>
            </div>
            <div className="frases">
              {motivos.map((m) => (
                <details key={m.nombre} name="motivo" className="frase">
                  <summary>
                    <span className="frase__dicho">«{m.frase}»</span>
                    <span className="frase__nombre">{m.nombre}</span>
                    <span className="frase__signo" aria-hidden="true" />
                  </summary>
                  <div className="frase__cuerpo">
                    <p>{m.texto}</p>
                    <Link href="#solicitud">Pedir una primera sesión</Link>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo trabajo */}
        <section className="seccion seccion--papel" id="como-trabajo" aria-labelledby="t-trabajo">
          <div className="contenedor dos-columnas">
            <div className="columna-texto">
              <h2 id="t-trabajo">Parto de lo que dices, no de una receta.</h2>
              <p>
                Trabajo desde un enfoque integral con perspectiva psicoanalítica. En la práctica, eso significa que
                las sesiones no siguen un guion: hablas de lo que te ocupa y yo escucho con atención lo que dices, y
                también lo que se repite, lo que se evita y lo que cuesta nombrar.
              </p>
              <p>
                Desde ahí vamos entendiendo juntos qué te pasa y qué quieres hacer con eso. Adapto la forma de
                trabajar a cada persona, y mantengo formación continua y supervisión clínica regular.
              </p>
            </div>
            <div>
              <h3 className="subtitulo">Desde tu primer mensaje</h3>
              <ol className="pasos">
                {pasos.map((p) => (
                  <li key={p.titulo}>
                    <h4>{p.titulo}</h4>
                    <p>{p.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section className="seccion seccion--bruma" id="sobre-mi" aria-labelledby="t-sobre">
          <div className="contenedor">
            <div className="sobre">
              <div className="sobre__foto">
                <Image
                  src={sillon}
                  alt="Un sillón azul junto a una lámpara encendida y una ventana con vista a los tejados de Barcelona al anochecer."
                  placeholder="blur"
                  sizes="(max-width: 860px) 100vw, 38vw"
                />
              </div>
              <div className="columna-texto">
                <h2 id="t-sobre">Quién te va a escuchar</h2>
                <p>
                  Soy psicólogo, titulado en la Universidad Autónoma de Chile en 2018. Llevo más de cinco años
                  acompañando a personas en contextos muy distintos: colegios, salud pública, programas comunitarios
                  y mi consulta particular.
                </p>
                <p>
                  Hoy vivo en Barcelona. Curso el Máster en Actuación Clínica en Psicoanálisis y Psicopatología de la
                  Universitat de Barcelona y trabajo con adolescentes en un hospital de día. Atiendo mi consulta
                  online desde 2022, en español.
                </p>
                <p>
                  Haber trabajado con familias, escuelas y equipos de salud me enseñó que nadie llega solo con su
                  problema: llega con su historia, su entorno y sus maneras de arreglárselas. Eso es lo que escucho.
                </p>
              </div>
            </div>

            <h3 className="subtitulo subtitulo--espaciado">Formación y trayectoria</h3>
            <dl className="trayectoria">
              {trayectoria.map((t) => (
                <div key={t.periodo + t.cargo}>
                  <dt>{t.periodo}</dt>
                  <dd>
                    <strong>{t.cargo}</strong>
                    <span className="trayectoria__lugar">{t.lugar}</span>
                    {t.detalle && <span className="trayectoria__detalle">{t.detalle}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Terapia online */}
        <section className="online" aria-labelledby="t-online">
          <div className="online__foto">
            <Image
              src={escritorio}
              alt="Un escritorio al anochecer con una lámpara encendida, un cuaderno, una taza de té, audífonos y un portátil abierto."
              fill
              placeholder="blur"
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
          <div className="online__texto">
            <h2 id="t-online">La consulta queda donde estés tú.</h2>
            <p>
              Las sesiones son por videollamada. Necesitas un lugar donde puedas hablar con tranquilidad, conexión a
              internet y, ojalá, audífonos.
            </p>
            <p>Yo atiendo desde {site.ciudad}. El día y la hora los coordinamos según tu zona horaria.</p>
            <RelojDoble />
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="seccion seccion--papel" id="preguntas" aria-labelledby="t-preguntas">
          <div className="contenedor dos-columnas dos-columnas--estrecha">
            <div>
              <h2 id="t-preguntas">Lo que suelen preguntarme antes de empezar</h2>
            </div>
            <div className="preguntas">
              {preguntas.map((p) => (
                <details key={p.q} className="pregunta">
                  <summary>
                    <span>{p.q}</span>
                    <span className="frase__signo" aria-hidden="true" />
                  </summary>
                  <p>{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Solicitud de primera sesión */}
        <section className="seccion solicitud" id="solicitud" aria-labelledby="t-solicitud">
          <div className="contenedor dos-columnas">
            <div className="columna-texto">
              <h2 id="t-solicitud">Pide tu primera sesión</h2>
              <p className="entrada">
                Cuéntame lo básico y te escribo para coordinar. No necesitas tenerlo claro para empezar.
              </p>
              <ul className="garantias">
                <li>Te respondo yo, personalmente.</li>
                <li>Tus datos se guardan cifrados y solo se usan para contactarte.</li>
                <li>Pedir una primera sesión no te compromete a continuar.</li>
              </ul>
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
                <strong>Este formulario no es para urgencias.</strong> Si estás en riesgo ahora, llama al 024 o al 112
                en España, al *4141 o al 131 en Chile, o acude al servicio de urgencias más cercano.
              </p>
            </div>
            <Formulario />
          </div>
        </section>

        {/* Compartir */}
        <section className="compartir" aria-labelledby="t-compartir">
          <div className="contenedor compartir__fila">
            <div>
              <h2 id="t-compartir">¿Pensaste en alguien mientras leías?</h2>
              <p>A veces lo más difícil es dar el primer paso. Puedes enviarle esta página.</p>
            </div>
            <Compartir url={site.url} />
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
