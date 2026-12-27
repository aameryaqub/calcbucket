import { MetadataRoute } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import { PSEO_VARIATIONS } from '@/data/calculators-seo';
import { GUIDE_ARTICLES } from '@/data/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calcbucket.com';

  const staticRoutes = [
    '',
    '/calculators',
    '/calculators/quadratic-formula',
    '/calculators/ohms-law',
    '/calculus',
    '/linear-algebra',
    '/physics',
    '/computer-systems',
    '/tutorials',
    '/guides',
    '/formulas',
    '/constants',
    '/about',
    '/contact',
    '/privacy',
    '/privacy-policy',
    '/academic-integrity',
    '/terms',
    '/accessibility',
  ].map(route => {
    const path = route ? (route.startsWith('/') ? route : `/${route}`) : '';
    const cleanUrl = path === '' || path === '/' ? baseUrl : `${baseUrl}${path}`;
    return {
      url: cleanUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: cleanUrl === baseUrl
        ? 1.0
        : ['/about', '/contact', '/privacy', '/privacy-policy', '/academic-integrity', '/terms', '/accessibility'].includes(path)
        ? 0.6
        : 0.8,
    };
  });

  const variationRoutes = PSEO_VARIATIONS.map(v => ({
    url: `${baseUrl}${v.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: v.priority,
  }));

  const guideRoutes = GUIDE_ARTICLES.map(g => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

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

  [...staticRoutes, ...calculatorRoutes, ...variationRoutes, ...guideRoutes].forEach(entry => {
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
