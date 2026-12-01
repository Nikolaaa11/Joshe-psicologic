import type { MetadataRoute } from 'next';
import { recursos } from '@/lib/recursos';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/recursos`, changeFrequency: 'monthly', priority: 0.7 },
    ...recursos.map((r) => ({
      url: `${site.url}/recursos/${r.slug}`,
      lastModified: r.fecha,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    { url: `${site.url}/privacidad`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/aviso-legal`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
