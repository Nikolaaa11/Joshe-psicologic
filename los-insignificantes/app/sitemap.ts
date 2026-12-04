import type { MetadataRoute } from 'next';
import { sitio } from '@/lib/sitio';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: sitio.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${sitio.url}/privacidad`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
