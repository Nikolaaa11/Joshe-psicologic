import localFont from 'next/font/local';

/** Piazzolla (Huerta Tipográfica): titulares y frases. Variable en peso y tamaño óptico. */
export const display = localFont({
  src: [
    { path: './fonts/piazzolla-latin-opsz-normal.woff2', style: 'normal', weight: '100 900' },
    { path: './fonts/piazzolla-latin-opsz-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

/** Onest: texto e interfaz. */
export const texto = localFont({
  src: [{ path: './fonts/onest-latin-wght-normal.woff2', style: 'normal', weight: '100 900' }],
  variable: '--font-text',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});
