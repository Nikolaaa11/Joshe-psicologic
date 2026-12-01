import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import escritorio from '@/assets/escritorio.jpg';
import sillon from '@/assets/sillon.jpg';
import apagadaAncha from '@/assets/ventana-ancha-apagada.webp';
import ventanaAncha from '@/assets/ventana-ancha.jpg';
import apagada from '@/assets/ventana-apagada.webp';
import ventana from '@/assets/ventana.jpg';
import { BarraMovil } from '@/components/BarraMovil';
import { Cabecera } from '@/components/Cabecera';
import { Compartir } from '@/components/Compartir';
import { Formulario } from '@/components/Formulario';
import { Marca } from '@/components/Iconos';
import { Motivos } from '@/components/Motivos';
import { Pie } from '@/components/Pie';
import { Relojes } from '@/components/Reloj';
import { Reservas } from '@/components/Reservas';
import { Trayectoria } from '@/components/Trayectoria';
import { datosConsulta, enlaceWhatsApp, pasos, preguntas, site } from '@/lib/site';

const ALT_PORTADA = 'Fachada de un edificio de Barcelona al anochecer, con una sola ventana encendida.';
const ANCHA = '(min-width: 700px)';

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

/**
 * La fotografía de portada, apaisada en pantallas anchas y vertical en el teléfono.
 * Encima va un parche con la misma ventana a oscuras: al desvanecerse, la luz se enciende.
 */
function FotoPortada() {
  const comun = { alt: ALT_PORTADA, priority: true, quality: 80 } as const;
  const tamanos = '(max-width: 1500px) 100vw, 1440px';
  const {
    props: { srcSet: ancha },
  } = getImageProps({ ...comun, src: ventanaAncha, sizes: tamanos });
  const {
    props: { srcSet: alta, ...img },
  } = getImageProps({ ...comun, src: ventana, sizes: '100vw' });

  return (
    <>
      <picture className="portada__foto">
        <source media={ANCHA} srcSet={ancha} sizes={tamanos} />
        <source srcSet={alta} sizes="100vw" />
        <img {...img} alt={ALT_PORTADA} />
      </picture>
      <picture className="portada__apagada" aria-hidden="true">
        <source media={ANCHA} srcSet={apagadaAncha.src} />
        <img src={apagada.src} alt="" />
      </picture>
    </>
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
        {/* Portada: una ventana que se enciende */}
        <section className="portada" aria-labelledby="titular">
          <div className="portada__texto">
            <h1 id="titular" className="titular">
              Un espacio para poner en palabras lo que pesa.
            </h1>
            <p className="entrada">Psicoterapia online en español, para adolescentes y adultos.</p>
            <div className="portada__acciones">
              <Link className="btn btn--primario btn--grande" href="#solicitud">
                Pedir una primera sesión
              </Link>
              <Link className="btn btn--texto btn--grande" href="#como-trabajo">
                Ver cómo trabajo
              </Link>
            </div>
          </div>
          <div className="portada__marco">
            <FotoPortada />
            <div className="vidrio">
              <Relojes className="relojes relojes--vidrio" />
            </div>
          </div>
        </section>

        {/* Presentación */}
        <section className="presentacion" aria-label="Presentación">
          <div className="contenedor">
            <p className="declaracion">
              Soy {site.nombre}, psicólogo.{' '}
              <span className="tenue">
                Acompaño a adolescentes y adultos en psicoterapia individual, por videollamada y en español. Llevo más
                de cinco años trabajando en colegios, salud pública, programas comunitarios y consulta particular.
              </span>
            </p>
          </div>
        </section>

        {/* Motivos de consulta, en palabras de quien consulta */}
        <section className="seccion seccion--gris" id="motivos" aria-labelledby="t-motivos">
          <div className="contenedor">
            <div className="encabezado">
              <h2 id="t-motivos">Casi nadie llega diciendo «tengo ansiedad».</h2>
              <p className="entrada">Se llega con frases como estas. Elige la que más se parezca a lo que te pasa.</p>
            </div>
            <Motivos />
          </div>
        </section>

        {/* Cómo trabajo */}
        <section className="seccion" id="como-trabajo" aria-labelledby="t-trabajo">
          <div className="contenedor">
            <div className="encabezado">
              <h2 id="t-trabajo">Parto de lo que dices, no de una receta.</h2>
            </div>

            <div className="bento">
              <article className="tesela tesela--enfoque">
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

              <div className="tesela tesela--foto">
                <Image
                  src={sillon}
                  alt="Un sillón azul junto a una lámpara encendida y una ventana con vista a los tejados de Barcelona al anochecer."
                  fill
                  placeholder="blur"
                  sizes="(max-width: 860px) 100vw, 480px"
                />
              </div>

              <article className="tesela tesela--noche">
                <div>
                  <h3>Por videollamada, donde estés.</h3>
                  <p>Atiendo desde {site.ciudad}. El día y la hora los coordinamos según tu zona horaria.</p>
                </div>
                <Relojes />
              </article>

              <article className="tesela tesela--datos">
                <h3>La consulta, en breve.</h3>
                <dl className="datos">
                  {datosConsulta.map((d) => (
                    <div key={d.rotulo}>
                      <dt>{d.rotulo}</dt>
                      <dd>{d.texto}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>

            <div className="proceso">
              <h3>Desde tu primer mensaje</h3>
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
        <section className="seccion seccion--gris seccion--sobre" id="sobre-mi" aria-labelledby="t-sobre">
          <div className="contenedor">
            <div className="sobre">
              <div className="sobre__foto">
                <Image
                  src={escritorio}
                  alt="Un escritorio al anochecer con una lámpara encendida, un cuaderno, una taza de té, audífonos y un portátil abierto."
                  fill
                  placeholder="blur"
                  sizes="(max-width: 860px) 100vw, 520px"
                />
              </div>
              <div className="sobre__texto">
                <h2 id="t-sobre">Quién te va a escuchar.</h2>
                <blockquote className="cita voz">
                  «Nadie llega solo con su problema: llega con su historia, su entorno y sus maneras de arreglárselas.
                  Eso es lo que escucho.»
                </blockquote>
                <p className="firma">
                  <Marca lado={48} />
                  <span>
                    <strong>{site.nombreCompleto}</strong>
                    Psicólogo
                  </span>
                </p>
                <div className="sobre__bio">
                  <p>
                    Me titulé en la Universidad Autónoma de Chile en 2018. Trabajé en convivencia escolar, estuve a
                    cargo del programa de salud mental de un centro de salud familiar y de talleres de parentalidad
                    con más de 500 familias. Atiendo mi consulta online desde 2022.
                  </p>
                  <p>
                    Hoy vivo en Barcelona, donde curso un máster en psicoanálisis en la Universitat de Barcelona y
                    trabajo con adolescentes en un hospital de día.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <Trayectoria />
        </section>

        {/* Preguntas frecuentes */}
        <section className="seccion" id="preguntas" aria-labelledby="t-preguntas">
          <div className="contenedor dos-columnas">
            <div>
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

            <p className="garantias">
              Te respondo yo, personalmente. Tus datos se guardan cifrados. Pedir una sesión no te compromete a
              continuar.
            </p>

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
