import { MetadataRoute } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calcbucket.com';

  const staticRoutes = [
    '',
    '/calculators',
    '/tutorials',
    '/formulas',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/accessibility',
  ].map(route => {
    const path = route ? (route.startsWith('/') ? route : `/${route}`) : '';
    const cleanUrl = path === '' || path === '/' ? baseUrl : `${baseUrl}${path}`;
    return {
      url: cleanUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: cleanUrl === baseUrl ? 1.0 : 0.8,
    };
  });

  const calculatorRoutes = ALL_CALCULATORS.map(calc => {
    const slug = calc.slug.startsWith('/') ? calc.slug : `/${calc.slug}`;
    const cleanUrl = slug === '/' ? baseUrl : `${baseUrl}${slug}`;
    return {
      url: cleanUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: calc.tier === 1 ? 0.9 : calc.tier === 2 ? 0.7 : 0.6,
    };
  });

  // Deduplicate strictly by absolute canonical url
  const urlMap = new Map<string, MetadataRoute.Sitemap[number]>();

  [...staticRoutes, ...calculatorRoutes].forEach(entry => {
    const existing = urlMap.get(entry.url);
    if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
      urlMap.set(entry.url, entry);
    }
  });

  // Add converter sub-routes explicitly (they use dynamic routes)
  const converterCategories = ['length', 'area', 'volume', 'mass', 'temperature', 'speed'];
  const converterRoutes = converterCategories.map(cat => {
    const slug = `/converters/${cat}`;
    const cleanUrl = `${baseUrl}${slug}`;
    return {
      url: cleanUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    };
  });

  converterRoutes.forEach(entry => {
    const existing = urlMap.get(entry.url);
    if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
      urlMap.set(entry.url, entry);
    }
  });

  return Array.from(urlMap.values());
}
