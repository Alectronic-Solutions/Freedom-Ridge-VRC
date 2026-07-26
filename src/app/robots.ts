import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // No `host`: that directive takes a bare hostname, and siteConfig.url carries
  // the /Freedom-Ridge-VRC project path, which would emit a malformed line.
  // Note that on a GitHub Pages project site this file lands at
  // /Freedom-Ridge-VRC/robots.txt, which crawlers do not read (they only fetch
  // the origin root), so submit sitemap.xml directly in Search Console.
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
