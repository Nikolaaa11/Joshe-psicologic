import Image from 'next/image';
import Link from 'next/link';
import { AgendaCal } from '@/components/AgendaCal';
import { Cabecera } from '@/components/Cabecera';
import { Formulario } from '@/components/Formulario';
import { Insignificante } from '@/components/Marca';
import { Pie } from '@/components/Pie';
import { Visita } from '@/components/Visita';
import { equipo, hayCal, ideas, pasos, preguntas, sitio } from '@/lib/sitio';

/** Lo que parece no importar: cinco cosas que se dicen. El tipo va en el margen. */
const muestras = [
  {
    tipo: 'Un lapsus',
    frase: (
      <>
        «Hasta mañana, <s className="tachado">papá</s> Jorge.»
      </>
    ),
  },
  {
    tipo: 'Un olvido',
    frase: (
      <>
        «Se llamaba{' '}
        <span className="hueco">
          <span className="sr">(no le sale el nombre)</span>
        </span>
        . Lo tengo en la punta de la lengua.»
      </>
    ),
  },
  { tipo: 'Un chiste', frase: '«Lo dije en broma, ¿eh?»' },
  { tipo: 'Un sueño', frase: '«Solo me acuerdo de una puerta azul.»' },
  { tipo: 'Algo que se repite', frase: '«Otra vez me ha pasado lo mismo.»' },
];

/** Tres piezas de Instagram, para quien todavía no quiere reservar. */
const piezasInstagram = [
  {
    src: '/instagram/otra-vez.jpg',
    alt: 'Una hoja con una taza de café y varios cercos de otras tazas. Debajo, la frase «Otra vez me ha pasado lo mismo.»',
  },
  { src: '/instagram/lapsus.jpg', alt: 'Glosario insignificante: «Lapsus. Del latín lapsus: resbalón. Lo que se dice sin querer decirlo.»' },
  {
    src: '/instagram/la-nota.jpg',
    alt: 'Una nota escrita a mano: «Hasta mañana, Jorge», con «papá» tachado. Debajo, la frase «Hasta mañana, papá Jorge.»',
  },
];

function datosEstructurados() {
  const perfil = `https://www.instagram.com/${sitio.instagram}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: sitio.nombre,
        url: sitio.url,
        description: sitio.descripcion,
        slogan: sitio.bajada,
        availableLanguage: 'es',
        areaServed: 'Online',
        sameAs: [perfil],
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
      <Visita />
      <Cabecera enPortada />

      <main id="contenido">
        {/* Portada: la frase, y el círculo de bolígrafo que se dibuja alrededor del «in». */}
        <section className="portada margen" aria-labelledby="lema">
          <div className="pagina folio">
            <h1 id="lema" className="lema">
              <span className="sr">{sitio.lema}</span>
              <span aria-hidden="true">
                Nada de lo que dices es <Insignificante marcado />.
              </span>
            </h1>
            <p className="nota portada__nota">Un lapsus, un olvido, un chiste, un sueño.</p>
            <div className="portada__pie">
              <p className="bajada">{sitio.bajada}</p>
              <div className="portada__accion">
                <p className="portada__quienes">
                  Bautista y Nacho, psicólogos.
                  <br />
                  Desde {sitio.ciudad}, por videollamada y en español.
                </p>
                <Link className="boton" href="#reservar">
                  Reservar una primera entrevista
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Una franja de fotografía: los objetos que parecen no importar. */}
        <figure className="franja">
          <Image
            src="/imagenes/bodegon.jpg"
            alt="Sobre una superficie blanca, en fila y separados: una llave, un sello de correos, un clip, un botón azul, una taza con el cerco del café, una nota con una palabra tachada en rojo y un bolígrafo azul."
            width={2800}
            height={1200}
            sizes="100vw"
            priority
          />
        </figure>

        {/* Lo que el psicoanálisis toma en serio, dicho con ejemplos y no con teoría. */}
        <section className="seccion margen" aria-labelledby="t-muestras">
          <div className="pagina folio folio--lado">
            <p className="nota">Freud lo contó en «Psicopatología de la vida cotidiana», en 1901.</p>
            <h2 id="t-muestras">Lo que parece no importar</h2>
            <p className="lede">
              No hace falta un gran motivo para empezar. Lo que más pesa suele asomar donde parecía que no había nada.
            </p>
            <ul className="muestras">
              {muestras.map((m) => (
                <li key={m.tipo}>
                  <p className="nota muestra__tipo">{m.tipo}</p>
                  <p className="muestra">{m.frase}</p>
                </li>
              ))}
            </ul>
            <p className="muestras__cierre">
              Para el psicoanálisis, nada de esto es un despiste sin más. En una sesión, es por ahí por donde se empieza a
              hablar.
            </p>
            <figure className="foto lado muestras-foto">
              <Image
                src="/imagenes/nota-lapsus.jpg"
                alt="Una nota escrita a mano: «Hasta mañana, Jorge», con la palabra «papá» tachada antes de «Jorge»."
                width={1440}
                height={1800}
                sizes="(max-width: 1040px) 26rem, 23rem"
              />
              <figcaption>«Hasta mañana, papá Jorge.» Una nota de la cocina.</figcaption>
            </figure>
          </div>
        </section>

        {/* Lo que pensamos, de noche. */}
        <section className="seccion noche margen" aria-labelledby="t-ideas">
          <div className="pagina folio">
            <p className="nota">Lo que guía nuestro trabajo.</p>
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

        {/* En tu lengua: el español como lugar, también para quien vive fuera. */}
        <section className="seccion lengua margen" id="en-tu-lengua" aria-labelledby="t-lengua">
          <div className="pagina folio">
            <p className="nota">También si vives fuera de tu país.</p>
            <h2 id="t-lengua">En tu lengua</h2>
            <p className="lede">Hay cosas que solo se pueden decir con las palabras de casa.</p>
            <p className="texto">
              Atendemos en español, estés donde estés. Bautista es argentino y Nacho, chileno; los dos viven en{' '}
              {sitio.ciudad} y saben lo que es contar la propia vida lejos de donde empezó. En sesión puedes hablar como
              hablas: con tus expresiones, tus silencios y las palabras que se te escapen.
            </p>
            <figure className="foto foto--ancha">
              <Image
                src="/imagenes/cuaderno.jpg"
                alt="Un cuaderno abierto con renglones y margen rojo. En la página de la derecha, líneas escritas a mano en azul y una palabra rodeada con un círculo rojo; encima, un bolígrafo azul."
                width={2400}
                height={1600}
                sizes="(max-width: 900px) 100vw, 60rem"
              />
            </figure>
          </div>
        </section>

        {/* Cómo trabajamos: los pasos y las dudas de antes de empezar. */}
        <section className="seccion margen" id="como-trabajamos" aria-labelledby="t-como">
          <div className="pagina folio folio--lado">
            <p className="nota">Online, por videollamada.</p>
            <h2 id="t-como">Cómo trabajamos</h2>
            <p className="lede">Todo empieza con una primera entrevista. Es una conversación, no un examen.</p>
            <ol className="pasos">
              {pasos(hayCal).map((p, n) => (
                <li key={p.titulo}>
                  <span className="pasos__numero" aria-hidden="true">
                    {n + 1}
                  </span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <figure className="foto lado como-foto">
              <Image
                src="/imagenes/ventana.jpg"
                alt="La fachada de un edificio de noche, con todas las ventanas a oscuras menos una: abierta, con luz cálida y un balcón."
                width={1440}
                height={1800}
                sizes="(max-width: 1040px) 26rem, 23rem"
              />
              <figcaption>Lo único que hace falta: un sitio donde hablar sin que te interrumpan.</figcaption>
            </figure>
            <dl className="preguntas">
              {preguntas.map((p) => (
                <div key={p.q}>
                  <dt>{p.q}</dt>
                  <dd>{p.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Quiénes somos. */}
        <section className="seccion margen" id="quienes-somos" aria-labelledby="t-quienes">
          <div className="pagina folio">
            <p className="nota">Puedes elegir con quién hablar.</p>
            <h2 id="t-quienes">Quiénes somos</h2>
            <p className="lede">
              Somos dos psicólogos de orientación psicoanalítica. Nos conocimos en {sitio.ciudad}, en el Máster en
              Actuación Clínica en Psicoanálisis y Psicopatología de la Universitat de Barcelona.
            </p>
            <ul className="equipo">
              {equipo.map((e) => (
                <li key={e.nombre}>
                  <div className="equipo__foto">
                    <Image
                      src={e.foto}
                      alt={`Retrato de ${e.completo}`}
                      width={480}
                      height={600}
                      sizes="(max-width: 600px) 7.5rem, 19rem"
                    />
                  </div>
                  <h3>{e.nombre}</h3>
                  <p className="equipo__origen">
                    {e.completo}. {e.origen}.
                  </p>
                  <p className="equipo__texto">{e.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reservar. */}
        <section className="seccion margen" id="reservar" aria-labelledby="t-reservar">
          <div className="pagina folio folio--lado">
            <p className="nota">Sin escribir mensajes.</p>
            <h2 id="t-reservar">Reserva una primera entrevista</h2>
            <p className="lede">
              {hayCal
                ? 'Elige día y hora en la agenda de quien prefieras.'
                : 'Elige un horario y déjanos cómo escribirte. Después te contactamos nosotros.'}
            </p>
            <ul className="garantias">
              <li>Por videollamada y en español.</li>
              <li>No es un diagnóstico y no te compromete a seguir.</li>
              {!hayCal && <li>Tus datos se guardan cifrados y solo los vemos nosotros.</li>}
            </ul>
            <div className="reserva">
              {hayCal ? <AgendaCal enlaces={sitio.cal} /> : <Formulario />}
              <p className="urgencia">
                <strong>Esto no es un servicio de urgencias.</strong> Si estás en riesgo ahora, llama al 112 o al 024
                en España, o al número de emergencias de tu país, o acude a las urgencias más cercanas.
              </p>
            </div>
            <figure className="foto lado reservar-foto">
              <Image
                src="/imagenes/puerta-azul.jpg"
                alt="Una puerta azul entreabierta en una calle de Barcelona, con un hilo de luz que sale por la rendija."
                width={1440}
                height={1800}
                sizes="23rem"
              />
            </figure>
          </div>
        </section>

        {/* Para quien todavía no quiere reservar: lo que escribimos cada semana. */}
        <section className="seccion margen instagram" aria-labelledby="t-instagram">
          <div className="pagina folio">
            <p className="nota">Si todavía no es el momento.</p>
            <h2 id="t-instagram">Cada semana, algo insignificante</h2>
            <p className="lede">
              En Instagram escribimos sobre lapsus, olvidos, sueños y frases que se repiten. Sin consejos ni recetas.
            </p>
            <ul className="instagram__piezas">
              {piezasInstagram.map((p) => (
                <li key={p.src}>
                  <Image src={p.src} alt={p.alt} width={1080} height={1350} sizes="(max-width: 900px) 31vw, 14rem" />
                </li>
              ))}
            </ul>
            <p className="instagram__enlace">
              <a href={`https://www.instagram.com/${sitio.instagram}/`} target="_blank" rel="noopener noreferrer">
                Seguir a @{sitio.instagram} en Instagram
              </a>
            </p>
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
