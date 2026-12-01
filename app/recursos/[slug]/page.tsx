import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';
import { fechaLarga, recurso, recursos } from '@/lib/recursos';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return recursos.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = recurso(slug);
  if (!r) return {};
  return {
    title: r.titulo,
    description: r.resumen,
    alternates: { canonical: `/recursos/${r.slug}` },
    openGraph: { type: 'article', title: r.titulo, description: r.resumen, publishedTime: r.fecha },
  };
}

export default async function PaginaRecurso({ params }: Props) {
  const { slug } = await params;
  const r = recurso(slug);
  if (!r) notFound();

  const datos = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: r.titulo,
    description: r.resumen,
    datePublished: r.fecha,
    inLanguage: 'es',
    author: { '@type': 'Person', name: site.nombreCompleto, url: site.url },
    mainEntityOfPage: `${site.url}/recursos/${r.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }}
      />
      <Cabecera solida />
      <main id="contenido" className="interior">
        <article className="contenedor">
          <div className="interior__cuerpo">
            <h1>{r.titulo}</h1>
            <p className="interior__meta">
              Por {site.nombre}. {fechaLarga(r.fecha)}. {r.minutos} minutos de lectura.
            </p>
            <div className="prosa">
              {r.bloques.map((b, i) => {
                if (b.tipo === 'h2') return <h2 key={i}>{b.texto}</h2>;
                if (b.tipo === 'ul')
                  return (
                    <ul key={i}>
                      {b.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  );
                return <p key={i}>{b.texto}</p>;
              })}
            </div>
            <div className="cierre">
              <p>Si quieres conversar sobre lo que te pasa, puedes pedir una primera sesión.</p>
              <Link className="btn btn--luz" href="/#solicitud">
                Pedir una primera sesión
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Pie />
    </>
  );
}
