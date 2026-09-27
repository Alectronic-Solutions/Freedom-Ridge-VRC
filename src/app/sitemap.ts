import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { locales } from '@/lib/i18n';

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
    { path: '/news/', priority: 0.7, freq: 'weekly' },
    { path: '/notices/', priority: 0.5, freq: 'monthly' },
    { path: '/forms/', priority: 0.5, freq: 'monthly' },
    { path: '/about/', priority: 0.7, freq: 'monthly' },
    { path: '/get-involved/', priority: 0.7, freq: 'monthly' },
    { path: '/donate/', priority: 0.7, freq: 'monthly' },
    { path: '/volunteer/', priority: 0.6, freq: 'monthly' },
    { path: '/partners/', priority: 0.6, freq: 'monthly' },
    { path: '/transparency/', priority: 0.5, freq: 'yearly' },
    { path: '/contact/', priority: 0.8, freq: 'monthly' },
    { path: '/accessibility/', priority: 0.4, freq: 'yearly' },
    { path: '/accessibility/conformance-report/', priority: 0.3, freq: 'yearly' },
    { path: '/language-assistance/', priority: 0.5, freq: 'yearly' },
    { path: '/nondiscrimination/', priority: 0.3, freq: 'yearly' },
    { path: '/privacy/', priority: 0.3, freq: 'yearly' },
    { path: '/terms/', priority: 0.3, freq: 'yearly' },
  ];

  const serviceRoutes = siteConfig.services.map((s) => ({
    path: `/services/${s.slug}/`,
    priority: 0.8,
    freq: 'monthly' as const,
  }));

  const newsRoutes = siteConfig.news.map((n) => ({
    path: `/news/${n.slug}/`,
    priority: 0.6,
    freq: 'yearly' as const,
  }));

  const formRoutes = siteConfig.forms.map((f) => ({
    path: `/forms/${f.slug}/`,
    priority: 0.5,
    freq: 'yearly' as const,
  }));

  // /search/ is left out on purpose: it is noindex, and a results page is
  // not content.
  const allRoutes = [...staticRoutes, ...serviceRoutes, ...newsRoutes, ...formRoutes];

  // Every route is served twice, once per locale, under /en/ and /es/. Each
  // entry's `alternates.languages` cross-links the two so search engines treat
  // them as translations of one page (hreflang) rather than duplicate content.
  return locales.flatMap((locale) =>
    allRoutes.map((r) => {
      const path = r.path === '/' ? `/${locale}/` : `/${locale}${r.path}`;
      return {
        url: `${base}${path}`,
        lastModified,
        changeFrequency: r.freq,
        priority: r.priority,
        alternates: {
          languages: {
            en: `${base}${r.path === '/' ? '/en/' : `/en${r.path}`}`,
            es: `${base}${r.path === '/' ? '/es/' : `/es${r.path}`}`,
          },
        },
      };
    })
  );
}
