#!/usr/bin/env node
/**
 * routes-check.mjs
 * Compares the 43 calculator routes from config/calculators.config.ts
 * against the actual Next.js build output in .next/server/app
 * Prints only routes from config that have NO built page.
 */

import fs from 'fs';
import path from 'path';

// All 43 calculator route slugs from config/calculators.config.ts
// (excluding dynamic route parent /converters/[slug] which generates the 6 sub-routes)
const CONFIG_ROUTES = [
  // Tier 1: Flagship Solvers (7)
  '/',                           // scientific
  '/graphing',                   // graphing
  '/fractions',                  // fractions
  '/matrix',                     // matrix
  '/statistics',                 // statistics
  '/programmer',                 // programmer
  '/algebra/equation-solver',    // equation-solver

  // Tier 2: Core Math & Science (13)
  '/quadratic',                  // quadratic
  '/standard-deviation',         // standard-deviation
  '/mean-median-mode',           // mean-median-mode
  '/probability',                // probability
  '/trigonometry',               // trigonometry
  '/logarithm',                  // logarithm
  '/exponents',                  // exponents
  '/scientific-notation',        // scientific-notation
  '/unit-converter',             // unit-converter
  '/percentage',                 // percentage
  '/ratio-calculator',           // ratio-calculator
  '/derivatives',                // derivatives
  '/integrals',                  // integrals

  // Tier 3: Physics & Chemistry (8)
  '/physics/ohms-law',           // ohms-law
  '/physics/force',              // force-calculator
  '/physics/energy',             // energy-calculator
  '/physics/acceleration',       // acceleration-solver
  '/physics/density',            // density-calculator
  '/physics/pressure',           // pressure-calculator
  '/chemistry/molarity',         // molarity-calculator
  '/chemistry/ideal-gas-law',    // ideal-gas-law

  // Tier 4: Converters (6) - generated from dynamic /converters/[slug]
  '/converters/length',
  '/converters/area',
  '/converters/volume',
  '/converters/mass',
  '/converters/temperature',
  '/converters/speed',

  // Additional/Institutional (3)
  '/formulas',
  '/tutorials',
  '/complex-calculator',         // complex-calculator
];

// These are the 43 routes from the config
console.log(`Config routes: ${CONFIG_ROUTES.length}`);

// Read the Next.js build output directory
const BUILD_DIR = path.resolve('.next/server/app');

function getBuiltRoutes(dir, prefix = '') {
  const routes = new Set();
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const routePath = prefix + entry.name;
      
      if (entry.isDirectory()) {
        // Check if this directory has a page (static or server)
        const hasPage = fs.existsSync(path.join(fullPath, 'page.html')) ||
                        fs.existsSync(path.join(fullPath, 'page.js')) ||
                        fs.existsSync(path.join(fullPath, 'index.html'));
        if (hasPage) {
          routes.add('/' + routePath.replace(/\\/g, '/'));
        }
        // Recurse into subdirectories
        const subRoutes = getBuiltRoutes(fullPath, routePath + '/');
        subRoutes.forEach(r => routes.add(r));
      }
    }
  } catch (e) {
    // Directory doesn't exist
  }
  return routes;
}

const builtRoutes = getBuiltRoutes(BUILD_DIR);

// The root route `/` is special - check for it in the build output differently
const hasRootRoute = fs.existsSync(path.join(BUILD_DIR, 'page.html')) ||
                     fs.existsSync(path.join(BUILD_DIR, 'page.js')) ||
                     fs.existsSync(path.join(BUILD_DIR, 'index.html'));

// The dynamic /converters/[slug] route generates the 6 sub-routes
const hasConverterDynamicRoute = builtRoutes.has('/converters/[slug]');

console.log(`\nBuilt routes (${builtRoutes.size}):`);
for (const r of [...builtRoutes].sort()) {
  console.log(`  ✅ ${r}`);
}
if (hasRootRoute) console.log(`  ✅ / (root)`);
if (hasConverterDynamicRoute) console.log(`  ✅ /converters/[slug] (dynamic → 6 sub-routes)`);

console.log('\n--- MISSING ROUTES (from config, not built) ---');
let missingCount = 0;
for (const configRoute of CONFIG_ROUTES) {
  const normalized = configRoute.startsWith('/') ? configRoute : '/' + configRoute;
  
  let isBuilt = false;
  
  if (normalized === '/') {
    isBuilt = hasRootRoute;
  } else if (normalized.startsWith('/converters/')) {
    // Converter sub-routes are generated from the dynamic route
    isBuilt = hasConverterDynamicRoute;
  } else {
    isBuilt = builtRoutes.has(normalized) || 
              builtRoutes.has(normalized + '/') ||
              builtRoutes.has(normalized.replace(/\/$/, ''));
  }
  
  if (!isBuilt) {
    console.log(`  ❌ MISSING: ${normalized}`);
    missingCount++;
  }
}

if (missingCount === 0) {
  console.log('\n✅ All 43 config routes have built pages!');
  process.exit(0);
} else {
  console.log(`\n❌ ${missingCount} routes missing from build.`);
  process.exit(1);
}