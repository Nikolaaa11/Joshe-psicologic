import type { Metadata } from 'next';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Titularidad del sitio, alcance de la información publicada y condiciones de uso.',
  alternates: { canonical: '/aviso-legal' },
};

export default function AvisoLegal() {
  return (
    <>
      <Cabecera solida />
      <main id="contenido" className="interior">
        <div className="contenedor">
          <div className="interior__cuerpo">
            <h1>Aviso legal</h1>
            <p className="interior__meta">Última actualización: 1 de diciembre de 2026</p>
            <div className="prosa">
              <h2>Titular del sitio</h2>
              <p>
                Este sitio pertenece a {site.nombreCompleto}, psicólogo titulado por la Universidad Autónoma de Chile
                (2018), con domicilio en {site.ciudad}, España. Contacto:{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>

              <h2>Qué es este sitio y qué no es</h2>
              <p>
                Aquí se presenta una consulta de psicoterapia online y se ofrece un formulario para pedir una primera
                sesión. Los textos de la sección Recursos son informativos: no son un diagnóstico ni reemplazan una
                consulta con un profesional.
              </p>
              <p>
                Enviar el formulario no crea por sí solo una relación terapéutica. Esa relación comienza cuando
                acordamos, de forma expresa, iniciar un proceso.
              </p>

              <h2>Emergencias</h2>
              <p>
                Esta consulta no atiende urgencias. Si tú o alguien cercano está en riesgo, llama al 024 o al 112 en
                España, al *4141 o al 131 en Chile, o acude al servicio de urgencias más cercano.
              </p>

              <h2>Contenido e imágenes</h2>
              <p>
                Los textos son de {site.nombreCompleto}. Las fotografías de ambiente fueron generadas con
                inteligencia artificial y no muestran la consulta ni a personas reales.
              </p>

              <h2>Enlaces a otros sitios</h2>
              <p>
                Si este sitio enlaza a páginas de terceros, lo hace como referencia. No soy responsable de su
                contenido ni de sus políticas de privacidad.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Pie />
    </>
  );
}
