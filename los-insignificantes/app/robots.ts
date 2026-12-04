import type { MetadataRoute } from 'next';
import { sitio } from '@/lib/sitio';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/panel', '/api/'] }],
    sitemap: `${sitio.url}/sitemap.xml`,
  };
}
