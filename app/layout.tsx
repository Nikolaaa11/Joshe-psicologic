import type { Metadata, Viewport } from 'next';
import { display, texto } from './fonts';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titulo,
    template: `%s | ${site.nombre}, psicólogo`,
  },
  description: site.descripcion,
  applicationName: site.nombre,
  authors: [{ name: site.nombreCompleto }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    siteName: `${site.nombre}, psicólogo`,
    title: site.titulo,
    description: site.descripcion,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Una ventana encendida al anochecer en Barcelona' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.titulo,
    description: site.descripcion,
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#2A3877',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${texto.variable}`}>
      <body>
        <a className="saltar" href="#contenido">
          Ir al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
