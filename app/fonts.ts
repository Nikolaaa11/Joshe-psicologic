import localFont from 'next/font/local';

/** Inter, con tamaño óptico: texto, interfaz y titulares. */
export const sans = localFont({
  src: [{ path: './fonts/inter-latin-opsz-normal.woff2', style: 'normal', weight: '100 900' }],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Helvetica Neue', 'Segoe UI', 'Arial', 'sans-serif'],
});

/** Piazzolla cursiva (Huerta Tipográfica): solo para las frases de quienes consultan. */
export const voz = localFont({
  src: [{ path: './fonts/piazzolla-latin-opsz-italic.woff2', style: 'italic', weight: '100 900' }],
  variable: '--font-voz',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});
