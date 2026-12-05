import Image from 'next/image';
import Link from 'next/link';
import { AgendaCal } from '@/components/AgendaCal';
import { Cabecera } from '@/components/Cabecera';
import { Formulario } from '@/components/Formulario';
import { Insignificante } from '@/components/Marca';
import { Pie } from '@/components/Pie';
import { Visita } from '@/components/Visita';
import { equipo, hayCal, ideas, pasos, preguntas, sitio } from '@/lib/sitio';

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
      <Cabecera enPortada />

      <main id="contenido">
        {/* Portada: la frase, y el «in» que se marca al llegar. */}
        <section className="portada" aria-labelledby="lema">
          <div className="pagina portada__marco">
            <h1 id="lema" className="lema">
              <span className="sr">{sitio.lema}</span>
              <span aria-hidden="true">
                Nada de lo que dices es <Insignificante />.
              </span>
            </h1>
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
            src="/imagenes/objetos.jpg"
            alt="Sobre un mantel claro, separados: una llave, un billete arrugado, un botón, una taza de café, un lápiz y una nota con una palabra tachada."
            width={2800}
            height={1200}
            sizes="100vw"
          />
          <figcaption className="pagina">Una llave, un botón, una nota tachada.</figcaption>
        </figure>

        {/* Lo que el psicoanálisis toma en serio, dicho con ejemplos y no con teoría. */}
        <section className="seccion" aria-labelledby="t-muestras">
          <div className="pagina dos-columnas">
            <div className="dos-columnas__lado">
              <h2 id="t-muestras">Lo que parece no importar</h2>
              <p className="lede">
                No hace falta un gran motivo para empezar. Lo que más pesa suele asomar en lo que parecía no importar.
              </p>
              <figure className="foto foto--lado">
                <Image
                  src="/imagenes/nota-lapsus.jpg"
                  alt="Una nota escrita a mano: «Hasta mañana, Jorge», con la palabra «papá» tachada antes de «Jorge»."
                  width={1440}
                  height={1800}
                  sizes="(max-width: 900px) 100vw, 26rem"
                />
              </figure>
            </div>
            <div>
              <ul className="muestras">
                <li>
                  <p className="muestra__tipo">Un lapsus</p>
                  <p className="muestra">
                    «Hasta mañana, <s className="tachado">papá</s> Jorge.»
                  </p>
                </li>
                <li>
                  <p className="muestra__tipo">Un olvido</p>
                  <p className="muestra">
                    «Se llamaba{' '}
                    <span className="hueco">
                      <span className="sr">(no le sale el nombre)</span>
                    </span>
                    . Lo tengo en la punta de la lengua.»
                  </p>
                </li>
                <li>
                  <p className="muestra__tipo">Un chiste</p>
                  <p className="muestra">«Lo dije en broma, ¿eh?»</p>
                </li>
                <li>
                  <p className="muestra__tipo">Un sueño</p>
                  <p className="muestra">«Solo me acuerdo de una puerta azul.»</p>
                </li>
                <li>
                  <p className="muestra__tipo">Algo que se repite</p>
                  <p className="muestra">«Otra vez me ha pasado lo mismo.»</p>
                </li>
              </ul>
              <p className="muestras__cierre">
                Freud construyó el psicoanálisis tomándose en serio todo esto. En una sesión, es por ahí por donde se
                empieza a hablar.
              </p>
            </div>
          </div>
        </section>

        {/* Lo que pensamos, sobre tinta. */}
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

        {/* Cómo trabajamos: los pasos y las dudas de antes de empezar. */}
        <section className="seccion" id="como-trabajamos" aria-labelledby="t-como">
          <div className="pagina">
            <div className="encabezado">
              <h2 id="t-como">Cómo trabajamos</h2>
              <p className="lede">Atendemos online, por videollamada y en español. Todo empieza con una primera entrevista.</p>
            </div>
            <figure className="foto foto--ancha">
              <Image
                src="/imagenes/mesa-ventana.jpg"
                alt="Una mesa junto a una ventana con contraventanas de madera: un portátil abierto, unos auriculares y un vaso de agua, con la luz de la tarde."
                width={2400}
                height={1350}
                sizes="(max-width: 1340px) 100vw, 78rem"
              />
              <figcaption>Lo único que hace falta: un lugar donde hablar sin que te interrumpan.</figcaption>
            </figure>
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
        <section className="seccion seccion--linea" id="quienes-somos" aria-labelledby="t-quienes">
          <div className="pagina">
            <div className="encabezado">
              <h2 id="t-quienes">Quiénes somos</h2>
              <p className="lede">
                Somos dos psicólogos de orientación psicoanalítica. Nos conocimos en Barcelona, en el Máster en
                Actuación Clínica en Psicoanálisis y Psicopatología de la Universitat de Barcelona.
              </p>
            </div>
            <ul className="equipo">
              {equipo.map((e) => (
                <li key={e.nombre}>
                  <div className="equipo__foto">
                    <Image
                      src={e.foto}
                      alt={`Retrato de ${e.completo}`}
                      width={480}
                      height={600}
                      sizes="(max-width: 600px) 7rem, 10rem"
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
        <section className="seccion reservar" id="reservar" aria-labelledby="t-reservar">
          <div className="pagina dos-columnas dos-columnas--reserva">
            <div className="dos-columnas__lado">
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
              <figure className="foto foto--lado foto--puerta">
                <Image
                  src="/imagenes/puerta-azul.jpg"
                  alt="Una puerta azul entreabierta en una calle de Barcelona, con un hilo de luz que sale por la rendija."
                  width={1440}
                  height={1800}
                  sizes="(max-width: 900px) 100vw, 22rem"
                />
              </figure>
            </div>
            <div>
              {hayCal ? <AgendaCal enlaces={sitio.cal} /> : <Formulario />}
              <p className="urgencia">
                <strong>Esto no es un servicio de urgencias.</strong> Si estás en riesgo ahora, llama al 112 o al 024
                en España, o al número de emergencias de tu país, o acude a las urgencias más cercanas.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
