import localFont from 'next/font/local';

/**
 * Piazzolla, de Huerta Tipográfica (Argentina): una letra de libro, pensada para leer mucho rato,
 * con tamaño óptico. Hace los títulos, las frases y el texto.
 */
export const serif = localFont({
  src: [
    { path: './fonts/piazzolla-latin-opsz-normal.woff2', style: 'normal', weight: '100 900' },
    { path: './fonts/piazzolla-latin-opsz-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

/** Archivo, de Omnibus-Type (Argentina): la interfaz, los botones, el formulario y los datos. */
export const sans = localFont({
  src: [{ path: './fonts/archivo-latin-wdth-wght-normal.woff2', style: 'normal', weight: '100 900' }],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});
