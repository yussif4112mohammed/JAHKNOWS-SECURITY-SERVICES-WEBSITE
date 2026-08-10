import { MetadataRoute } from 'next';
import { NAV_LINKS } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.jahsecuritygh.com';

  return NAV_LINKS.map((route) => ({
    url: `${baseUrl}${route.href}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route.href === '/' ? 1 : 0.8,
  }));
}
