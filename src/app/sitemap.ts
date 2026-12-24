import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '/', priority: 1.0 },
    { path: '/social', priority: 0.8 },
    { path: '/guide', priority: 0.7 },
    { path: '/estimate', priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    priority,
  }));
}
