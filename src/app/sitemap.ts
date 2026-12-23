import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL('/', siteUrl).toString(), priority: 1 },
    { url: new URL('/social', siteUrl).toString(), priority: 0.8 },
    { url: new URL('/guide', siteUrl).toString(), priority: 0.7 },
  ];
}
