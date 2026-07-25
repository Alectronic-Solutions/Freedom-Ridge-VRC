import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

const base = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, freq: 'weekly' },
    { path: '/services/', priority: 0.9, freq: 'monthly' },
    { path: '/eligibility/', priority: 0.8, freq: 'monthly' },
    { path: '/resources/', priority: 0.8, freq: 'monthly' },
    { path: '/events/', priority: 0.7, freq: 'weekly' },
    { path: '/about/', priority: 0.7, freq: 'monthly' },
    { path: '/get-involved/', priority: 0.7, freq: 'monthly' },
    { path: '/contact/', priority: 0.8, freq: 'monthly' },
    { path: '/accessibility/', priority: 0.4, freq: 'yearly' },
    { path: '/privacy/', priority: 0.3, freq: 'yearly' },
    { path: '/terms/', priority: 0.3, freq: 'yearly' },
  ];

  const serviceRoutes = siteConfig.services.map((s) => ({
    path: `/services/${s.slug}/`,
    priority: 0.8,
    freq: 'monthly' as const,
  }));

  return [...staticRoutes, ...serviceRoutes].map((r) => ({
    url: `${base}${r.path}`,
    lastModified,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
