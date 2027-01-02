import { MetadataRoute } from 'next';
import { PSEO_VARIATIONS } from '@/data/calculators-seo';
import { ALL_GUIDE_ARTICLES } from '@/data/guides';
import { getAllCalculatorSlugs, getCalculatorRegistry } from '@/config/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calcbucket.com';

  // Static institutional pages
  const staticRoutes = [
    '',
    '/calculators',
    '/calculus',
    '/linear-algebra',
    '/physics',
    '/computer-systems',
    '/tutorials',
    '/guides',
    '/guides/degrees-vs-radians',
    '/guides/ieee-754-vs-arbitrary-precision',
    '/calculators/quadratic-formula',
    '/calculators/ohms-law',
    '/calculators/final-grade',
    '/calculators/average',
    '/calculators/stamp-duty',
    '/formulas',
    '/constants',
    '/about',
    '/contact',
    '/privacy',
    '/privacy-policy',
    '/academic-integrity',
    '/terms',
    '/terms-of-service',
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

  // Dynamic calculator routes from registry (single source of truth)
  const registrySlugs = getAllCalculatorSlugs();
  const calculatorRoutes = registrySlugs.map(slug => {
    const registryEntry = getCalculatorRegistry(slug);
    const route = registryEntry?.metadata?.slug || `/${slug}`;
    const cleanRoute = route === '/' ? '' : route;
    const cleanUrl = cleanRoute ? `${baseUrl}${cleanRoute}` : baseUrl;
    const calc = registryEntry?.metadata;
    const priority = calc?.tier === 1 ? 0.9 : calc?.tier === 2 ? 0.7 : 0.6;
    return {
      url: cleanUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority,
    };
  });

  // pSEO variation routes
  const variationRoutes = PSEO_VARIATIONS.map(v => ({
    url: `${baseUrl}${v.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: v.priority,
  }));

  // Guide routes
  const guideRoutes = ALL_GUIDE_ARTICLES.map(g => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Converter sub-routes (dynamic routes)
  const converterCategories = ['length', 'area', 'volume', 'mass', 'temperature', 'speed'];
  const converterRoutes = converterCategories.map(cat => ({
    url: `${baseUrl}/converters/${cat}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Deduplicate strictly by absolute canonical url
  const urlMap = new Map<string, MetadataRoute.Sitemap[number]>();

  [...staticRoutes, ...calculatorRoutes, ...variationRoutes, ...guideRoutes, ...converterRoutes].forEach(entry => {
    const existing = urlMap.get(entry.url);
    if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
      urlMap.set(entry.url, entry);
    }
  });

  return Array.from(urlMap.values());
}
