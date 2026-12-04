import localFont from 'next/font/local';

/** Fraunces, con tamaño óptico: títulos y frases. */
export const serif = localFont({
  src: [
    { path: './fonts/fraunces-latin-opsz-normal.woff2', style: 'normal', weight: '100 900' },
    { path: './fonts/fraunces-latin-opsz-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

/** IBM Plex Sans: cuerpo e interfaz. */
export const sans = localFont({
  src: [{ path: './fonts/ibm-plex-sans-latin-wght-normal.woff2', style: 'normal', weight: '100 700' }],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});
