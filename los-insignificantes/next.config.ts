import path from 'node:path';
import type { NextConfig } from 'next';

const seguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const privado = [
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'Cache-Control', value: 'no-store' },
];

// Este sitio vive en una carpeta de un repositorio que tiene otro sitio en la raíz:
// se fija la raíz aquí para que Next no tome la del repositorio.
const raiz = path.resolve(__dirname);

const config: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: raiz,
  turbopack: { root: raiz },
  async headers() {
    return [
      { source: '/:path*', headers: seguridad },
      { source: '/panel/:path*', headers: privado },
      { source: '/api/:path*', headers: privado },
    ];
  },
};

export default config;
