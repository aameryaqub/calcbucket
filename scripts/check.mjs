import fs from 'fs';
import path from 'path';

const BASE_DIR = fs.realpathSync('.');

// Determine HTML directory (prefer out/ if static export, fallback to .next/server/app)
let HTML_DIR = path.join(BASE_DIR, 'out');
if (!fs.existsSync(HTML_DIR)) {
  HTML_DIR = path.join(BASE_DIR, '.next', 'server', 'app');
}

if (!fs.existsSync(HTML_DIR)) {
  console.error('❌ Build directory not found. Please run "npm run build" first.');
  process.exit(1);
}

// Locate sitemap.xml
let SITEMAP_PATH = path.join(BASE_DIR, 'out', 'sitemap.xml');
if (!fs.existsSync(SITEMAP_PATH)) {
  SITEMAP_PATH = path.join(BASE_DIR, '.next', 'server', 'app', 'sitemap.xml');
}

const EXPECTED_ROUTES = [
  '/',
  '/calculators',
  '/guides',
  '/formulas',
  '/tutorials',
  '/unit-converter',
  '/converters/length',
  '/converters/area',
  '/converters/volume',
  '/converters/mass',
  '/converters/temperature',
  '/converters/speed',
  '/graphing',
  '/fractions',
  '/matrix',
  '/statistics',
  '/programmer',
  '/algebra/equation-solver',
  '/quadratic',
  '/standard-deviation',
  '/mean-median-mode',
  '/probability',
  '/trigonometry',
  '/logarithm',
  '/exponents',
  '/scientific-notation',
  '/percentage',
  '/ratio-calculator',
  '/derivatives',
  '/integrals',
  '/complex-calculator',
  '/physics/ohms-law',
  '/physics/force',
  '/physics/energy',
  '/physics/acceleration',
  '/physics/density',
  '/physics/pressure',
  '/chemistry/molarity',
  '/chemistry/ideal-gas-law',
  '/about',
  '/contact',
  '/privacy',
  '/privacy-policy',
  '/academic-integrity',
  '/constants',
  '/terms',
  '/accessibility',
  '/calculus',
  '/linear-algebra',
  '/physics',
  '/computer-systems',
  '/calculators/quadratic-formula',
  '/calculators/ohms-law',
  '/calculators/final-grade',
  '/calculators/average',
  '/calculators/stamp-duty',
  '/calculators/ohms-law/voltage-calculator',
  '/calculators/ohms-law/current-calculator',
  '/calculators/ohms-law/resistance-calculator',
  '/calculators/ohms-law/electrical-power-calculator',
  '/calculators/quadratic-formula/discriminant-calculator',
  '/calculators/quadratic-formula/complex-roots-calculator',
  '/calculators/quadratic-formula/vertex-form-calculator',
  '/calculators/unit-converter/meters-to-feet',
  '/calculators/unit-converter/kilograms-to-pounds',
  '/calculators/unit-converter/celsius-to-fahrenheit',
  '/calculators/unit-converter/mph-to-kmh',
  '/guides/how-to-find-the-discriminant-step-by-step',
  '/guides/ohms-law-triangle-and-practice-problems',
  '/guides/degrees-vs-radians-scientific-calculator-guide',
  '/guides/ieee-754-floating-point-vs-arbitrary-precision',
  '/terms-of-service',
];

let ROUTES_TO_AUDIT = [...EXPECTED_ROUTES];

// Helper Functions
function readFileSafely(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf8');
    }
  } catch {}
  return null;
}

function getHtmlPath(route, baseDir) {
  const clean = route.replace(/^\//, '');
  if (clean === '') {
    return path.join(baseDir, 'index.html');
  }

  // 1. Direct file: /route.html
  const fileVariant = path.join(baseDir, `${clean}.html`);
  if (fs.existsSync(fileVariant)) return fileVariant;

  // 2. Subdirectory: /route/index.html
  const dirVariant = path.join(baseDir, clean, 'index.html');
  if (fs.existsSync(dirVariant)) return dirVariant;

  return fileVariant;
}

function countH1(html) {
  const matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi);
  return matches ? matches.length : 0;
}

function extractH1Text(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? match[1].replace(/<[^>]*>/g, '').trim() : '';
}

function extractTitle(html) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : null;
}

function extractDescription(html) {
  const match =
    html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  return match ? match[1].trim() : null;
}

function extractCanonical(html) {
  const match =
    html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
    html.match(/<link\b[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  return match ? match[1].trim() : null;
}

function extractInternalLinks(html) {
  const links = [];
  const regex = /<a\b[^>]*href=["']([^"']*)["']/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const href = m[1].trim();
    if (
      href &&
      !href.startsWith('http://') &&
      !href.startsWith('https://') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('javascript:') &&
      !href.startsWith('#')
    ) {
      links.push(href);
    }
  }
  return links;
}

function resolveLink(baseRoute, href) {
  const cleanHref = href.split('#')[0].split('?')[0];
  if (!cleanHref) return null;
  if (cleanHref.startsWith('/')) return cleanHref;
  if (cleanHref.startsWith('./') || cleanHref.startsWith('../')) {
    const baseDir = path.dirname(baseRoute === '/' ? '/' : baseRoute);
    return path.resolve(baseDir, cleanHref).replace(/\\/g, '/');
  }
  return null;
}

function isNextAsset(href) {
  return (
    href.startsWith('/_next/') ||
    href.startsWith('/static/') ||
    href.startsWith('/api/') ||
    href.includes('.css') ||
    href.includes('.js') ||
    href.includes('.woff') ||
    href.includes('.png') ||
    href.includes('.jpg') ||
    href.includes('.svg') ||
    href.includes('.ico') ||
    href.includes('.json')
  );
}

// -------------------------------------------------------------
// VERIFICATION RUNNER
// -------------------------------------------------------------

console.log('====================================================');
console.log('   CalcBucket Verification Gate (43 Routes & SEO)   ');
console.log('====================================================\n');
console.log(`Inspecting HTML in: ${path.relative(BASE_DIR, HTML_DIR)}`);

let totalFailures = 0;
const results = [];

// 1. Verify Manifest Availability
const manifestPath = path.join(BASE_DIR, 'public', 'manifest.json');
let manifestPass = false;
if (fs.existsSync(manifestPath)) {
  try {
    const manifestJson = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (manifestJson.name && manifestJson.start_url && Array.isArray(manifestJson.icons)) {
      manifestPass = true;
      console.log('✅ PWA Manifest: PASS (public/manifest.json is valid)');
    } else {
      console.error('❌ PWA Manifest: FAIL (missing required fields in manifest.json)');
      totalFailures++;
    }
  } catch (e) {
    console.error('❌ PWA Manifest: FAIL (invalid JSON)');
    totalFailures++;
  }
} else {
  console.error('❌ PWA Manifest: FAIL (public/manifest.json not found)');
  totalFailures++;
}

// 2. Verify Service Worker Availability
const swPath = path.join(BASE_DIR, 'public', 'sw.js');
let swPass = false;
if (fs.existsSync(swPath)) {
  const swContent = fs.readFileSync(swPath, 'utf8');
  if (swContent.includes('addEventListener') && swContent.includes('fetch')) {
    swPass = true;
    console.log('✅ Service Worker: PASS (public/sw.js exists and is valid)');
  } else {
    console.error('❌ Service Worker: FAIL (missing core listeners)');
    totalFailures++;
  }
} else {
  console.error('❌ Service Worker: FAIL (public/sw.js not found)');
  totalFailures++;
}

// 3. Verify Sitemap
const sitemapXml = readFileSafely(SITEMAP_PATH);
let sitemapPass = false;
let sitemapUrls = new Set();
if (sitemapXml) {
  const matches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)];
  matches.forEach(m => sitemapUrls.add(m[1].trim()));
  for (const url of sitemapUrls) {
    try {
      const route = new URL(url).pathname.replace(/\/$/, '') || '/';
      if (!ROUTES_TO_AUDIT.includes(route)) {
        ROUTES_TO_AUDIT.push(route);
      }
    } catch {}
  }
  console.log(`✅ Sitemap: PASS (${sitemapUrls.size} URLs indexed in sitemap.xml)`);
  sitemapPass = true;
} else {
  console.error('❌ Sitemap: FAIL (sitemap.xml not found)');
  totalFailures++;
}

console.log(`\n--- Route Auditing (${ROUTES_TO_AUDIT.length} Routes) ---\n`);

const allTitles = new Map();
const allDescriptions = new Map();
const checkedLinks = new Set();
let brokenLinkCount = 0;
const VALID_INTERNAL_ROUTES = new Set(ROUTES_TO_AUDIT);

for (const route of ROUTES_TO_AUDIT) {
  const check = {
    route,
    exists: false,
    h1: 'NOT TESTED',
    title: 'NOT TESTED',
    desc: 'NOT TESTED',
    canonical: 'NOT TESTED',
    sitemap: 'NOT TESTED',
    status: 'PASS',
  };

  const htmlPath = getHtmlPath(route, HTML_DIR);

  if (!fs.existsSync(htmlPath)) {
    check.exists = false;
    check.status = 'FAIL';
    totalFailures++;
    results.push(check);
    continue;
  }

  check.exists = true;
  const html = readFileSafely(htmlPath);

  if (!html) {
    check.status = 'FAIL';
    totalFailures++;
    results.push(check);
    continue;
  }

  // 1. Check H1
  const h1Count = countH1(html);
  if (h1Count === 1) {
    check.h1 = 'PASS (1)';
  } else {
    check.h1 = `FAIL (${h1Count})`;
    check.status = 'FAIL';
    totalFailures++;
  }

  // 2. Check Title
  const title = extractTitle(html);
  if (title) {
    if (allTitles.has(title)) {
      check.title = `FAIL (Dup with ${allTitles.get(title)})`;
      check.status = 'FAIL';
      totalFailures++;
    } else {
      allTitles.set(title, route);
      check.title = 'PASS';
    }
  } else {
    check.title = 'FAIL (Missing)';
    check.status = 'FAIL';
    totalFailures++;
  }

  // 3. Check Description
  const desc = extractDescription(html);
  if (desc) {
    if (allDescriptions.has(desc)) {
      check.desc = `FAIL (Dup with ${allDescriptions.get(desc)})`;
      check.status = 'FAIL';
      totalFailures++;
    } else {
      allDescriptions.set(desc, route);
      check.desc = 'PASS';
    }
  } else {
    check.desc = 'FAIL (Missing)';
    check.status = 'FAIL';
    totalFailures++;
  }

  // 4. Check Canonical
  const canonical = extractCanonical(html);
  if (canonical && canonical.startsWith('https://calcbucket.com')) {
    check.canonical = 'PASS';
  } else {
    check.canonical = canonical ? 'WARN' : 'FAIL';
    if (!canonical) {
      check.status = 'FAIL';
      totalFailures++;
    }
  }

  // 5. Check Sitemap
  const expectedUrl = route === '/' ? 'https://calcbucket.com' : `https://calcbucket.com${route}`;
  if (sitemapUrls.has(expectedUrl)) {
    check.sitemap = 'PASS';
  } else {
    check.sitemap = 'FAIL';
    check.status = 'FAIL';
    totalFailures++;
  }

  // 6. Check Internal Links on this page
  const internalLinks = extractInternalLinks(html);
  for (const link of internalLinks) {
    if (isNextAsset(link)) continue;
    const resolved = resolveLink(route, link);
    if (!resolved) continue;

    const norm = resolved === '/' ? '/' : resolved.replace(/\/$/, '');
    const linkKey = `${route}->${norm}`;

    if (!checkedLinks.has(linkKey)) {
      checkedLinks.add(linkKey);
      if (!VALID_INTERNAL_ROUTES.has(norm)) {
        console.warn(`⚠️ Broken internal link found: ${route} -> ${link} (resolved: ${norm})`);
        brokenLinkCount++;
      }
    }
  }

  results.push(check);
}

// Print formatted summary table
console.log('---------------------------------------------------------------------------------------------------------');
console.log('| Route                           | Exists | H1       | Title | Desc  | Canonical | Sitemap | Status  |');
console.log('---------------------------------------------------------------------------------------------------------');
for (const r of results) {
  const routeCol = r.route.padEnd(31).slice(0, 31);
  const existsCol = (r.exists ? 'YES' : 'NO').padEnd(6);
  const h1Col = r.h1.padEnd(8).slice(0, 8);
  const titleCol = r.title.startsWith('PASS') ? 'PASS ' : 'FAIL ';
  const descCol = r.desc.startsWith('PASS') ? 'PASS ' : 'FAIL ';
  const canonCol = r.canonical.padEnd(9).slice(0, 9);
  const sitemapCol = r.sitemap.padEnd(7).slice(0, 7);
  const statusCol = r.status === 'PASS' ? '✅ PASS' : '❌ FAIL';

  console.log(`| ${routeCol} | ${existsCol} | ${h1Col} | ${titleCol} | ${descCol} | ${canonCol} | ${sitemapCol} | ${statusCol} |`);
}
console.log('---------------------------------------------------------------------------------------------------------\n');

if (brokenLinkCount > 0) {
  console.log(`Broken Internal Links: ${brokenLinkCount}`);
  totalFailures += brokenLinkCount;
} else {
  console.log('✅ Internal Links: PASS (0 broken internal links)');
}

console.log(`\nVerification Summary: ${totalFailures === 0 ? 'ALL CHECKS PASSED ✅' : `${totalFailures} FAILURES ❌`}`);

process.exit(totalFailures > 0 ? 1 : 0);
