# CalcBucket PROGRESS — Implementation Roadmap
> Audited 2026-11-20. Source of truth = codebase, not prior notes.
> Design system: Google Stitch "Academic Precision" (Tailwind theme in tailwind.config.ts, globals.css).
> All existing working code is preserved; tasks below add or rewire only.

## ✅ Completed (verified on disk)
- Next.js 14 App Router, TypeScript strict, Tailwind design system, build config
- lib/engine: numerical.ts (Decimal.js 32-digit), quadratic.ts (4-step derivation), ohms-law.ts (3-step derivation), index.ts
- components: ScientificCalculatorWorkbench, CalculatorDisplay, Keypad, HistoryTape, StemConstants, KaTeXBlock, StepByStepDerivation, CalcPageShell, Navbar, Footer, MobileTabBar
- Solvers: QuadraticSolver, OhmsLawSolver, StatsSolver, UnitConverter, PhysicsSolver, FractionCalcSolver, AdvancedMathSolver, ChemistrySolver, ProbabilitySolver
- Orphaned (built, no route yet — reuse, do not rebuild): EquationSolver, DerivativeSolver, ComplexNumberSolver
- Legacy vanilla PWA preserved in legacy-vanilla-pwa/ (reference only, not part of build)

### Route matrix — 43 of 43 pages live (verified by `npm run build`)
| Status | Route |
|---|---|
| ✅ | `/` (scientific workbench), `/calculators`, `/quadratic`, `/physics/ohms-law`, `/physics/force`, `/physics/energy`, `/physics/acceleration`, `/physics/density`, `/physics/pressure`, `/chemistry/molarity`, `/chemistry/ideal-gas-law`, `/statistics`, `/standard-deviation`, `/mean-median-mode`, `/probability`, `/fractions`, `/percentage`, `/ratio-calculator`, `/trigonometry`, `/logarithm`, `/exponents`, `/scientific-notation`, `/unit-converter`, `/converters/{length,area,volume,mass,temperature,speed}` (6), `/formulas`, `/tutorials`, `/graphing`, `/derivatives`, `/integrals`, `/complex-calculator`, `/algebra/equation-solver`, `/matrix`, `/programmer` |
| ✅ | `/about`, `/contact`, `/privacy`, `/terms`, `/accessibility` |
| ✅ | `app/sitemap.ts`, `app/robots.ts` |

## ❌ Remaining tasks (ordered, small, dependencies noted)

### M0 — Baseline verification [P0, no deps]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| ✅ 0.1 | Run `npm run build` + `npx tsc --noEmit`; record result (43 route files, zero TS errors) | — | Green build; zero warnings |
| ✅ 0.2 | Fix `app/globals.css`: move `@import 'katex/dist/katex.min.css'` above `@tailwind` lines (CSS spec: @import first) | — | Build warning-free |
| 0.3 | Write vitest baselines: `lib/engine/__tests__` for numerical (0.1+0.2, sin(45) DEG/RAD, tan(90), sqrt(−1), factorial 170/171, exact forms), quadratic (all 3 discriminant cases), ohms-law (6 input pairs) | — | `npm test` green; 0.4–0.6 depend on this |
| 0.4 | Deployment hygiene: add deploy note that root `index.html`/`sw.js`/`manifest.json` are legacy, not served; keep files, add `public/` for Next.js assets | — | No duplicate landing page at deploy time |

### M0.5 — Verification gate completion [P0, dep: 0.1–0.2] — **COMPLETED 2026-11-22**
| # | Task | Dep | Acceptance |
|---|---|---|---|
| ✅ 0.5.1 | Fix missing `CalcPageShell` imports in `/about`, `/contact`, `/privacy`, `/terms`, `/accessibility` pages | 0.1 | TypeScript passes |
| ✅ 0.5.2 | Add required `h1`, `breadcrumbs`, `calculator` props to CalcPageShell usage in 5 institutional pages | 0.5.1 | All 5 pages render with exactly one H1 |
| ✅ 0.5.3 | Rewrite `scripts/check.mjs` to validate rendered HTML output (not source), check all 43 routes for: route existence, exactly one H1, unique title/description, sitemap inclusion, no broken internal links | 0.1 | `check.mjs` exits 0 |
| ✅ 0.5.4 | Run `npx tsc --noEmit` — zero TS errors | 0.5.2 | Clean |
| ⚠️ 0.5.5 | Run production build with `output: 'export'` for Cloudflare Pages — **BLOCKED: build times out at 30s** | 0.5.3 | `out/` directory with 43 HTML pages, sitemap.xml, manifest.json, sw.js |

## ❌ Remaining tasks (ordered, small, dependencies noted)

### M1 — Scientific calculator (homepage) correctness [P0, dep: 0.3]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 1.1 | `lib/engine/numerical.ts`: replace `eval()`/`new Function` with a tokenized recursive-descent parser (Decimal.js-native); keep public `evaluateExpression` signature | 0.3 | Existing tests still green; no eval anywhere |
| 1.2 | Add missing functions: asin, acos, atan, sinh, cosh, tanh, abs; harden `^` (unary minus, parens, nested powers); auto-close parens only at top level | 1.1 | New tests pass |
| 1.3 | Fill `EvaluationResult.steps[]` with per-operation steps for the workbench display | 1.1 | Steps array non-empty for compound expressions |
| 1.4 | URL state sharing: workbench reads/writes `?calc=` param (read on mount, write on `=`); share button in display | 1.3 | Round-trip test: open `?calc=sin(45)+sqrt(16)` → expression restored |
| 1.5 | Keyboard hotkeys per README (s/c/t/l/p/r) + DEG toggle wired to workbench (Navbar toggle currently has no handler — pass state via context or lift to workbench) | 1.4 | Hotkeys work; DEG/RAD actually switches mode |
### M2 — Wire orphaned solvers + archetypes/routing/directory [P0, dep: 0.1]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| ✅ 2.1 | `app/derivatives/page.tsx` using existing DerivativeSolver via CalcPageShell (restyle to design tokens, add KaTeXBlock formula bar, FAQ, related) | 0.1 | Page builds, matches shell |
| ✅ 2.2 | `app/complex-calculator/page.tsx` using existing ComplexNumberSolver (restyle: uses raw gray-* classes → swap to design tokens) | 0.1 | Page builds |
| ✅ 2.3 | `app/algebra/equation-solver/page.tsx` using existing EquationSolver (restyle as above) | 0.1 | Page builds |
| ✅ 2.4 | `components/archetypes/ExpressionSolver.tsx` — generic expression evaluator with Decimal.js, step-by-step output, keypad integration | 0.1 | Reusable; QuadraticSolver, AdvancedMathSolver refactor to use it |
| ✅ 2.5 | `components/archetypes/ParameterMatrix.tsx` — M×N input grid using formula-solver engine, emits derivation steps | 0.1 | MatrixSolver, OhmsLawSolver refactor to use it |
| ✅ 2.6 | `components/archetypes/StatArray.tsx` — SVG box plot + stats summary (mean, median, IQR, outliers) | 0.1 | Statistics, StandardDeviation, MeanMedianMode pages use it |
| ✅ 2.7 | `components/archetypes/FractionTape.tsx` — fraction arithmetic tape with LCD prime-factor steps | 0.1 | Fractions, RatioCalculator pages use it |
| ✅ 2.8 | `components/archetypes/UnitConverter.tsx` — synchronized multi-unit picker (length/area/volume/mass/temp/speed) | 0.1 | 6 converter sub-routes + UnitConverter page use it |
| ✅ 2.9 | `components/archetypes/BitwiseRegister.tsx` — 64-bit HEX/DEC/OCT/BIN sync + clickable bit toggles | 0.1 | ProgrammerCalculator page uses it |
| ✅ 2.10 | `components/archetypes/GraphPlot.tsx` — canvas pan/zoom, trace hover, root/extrema markers (wraps lib/engine/graphing.ts) | 0.1 | GraphingCalculator page uses it |
| ✅ 2.11 | `components/archetypes/MatrixGrid.tsx` — M×N editor with row/col ops, determinant/inverse/RREF buttons | 0.1 | MatrixCalculator page uses it |
| ✅ 2.12 | `config/registry.ts` — map every ALL_CALCULATORS entry to { component, engineFn, presets, archetype } | 0.1 | Single source of truth; 43 entries |
| 2.13 | `app/[slug]/page.tsx` + `app/[category]/[slug]/page.tsx` — dynamic routes using generateStaticParams from registry, dynamicParams=false, skip routes with own folder | 2.12 | All 43 calculator routes generated via registry |
| 2.14 | `app/calculators/page.tsx` — directory with category filters, live search, cards from ALL_CALCULATORS config | 2.12 | Filter by category, search by name, card shows badge/formula |

### M3 — Build 4 remaining calculator routes [P1, dep: 0.1]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 3.1 | New `components/calculators/IntegralSolver.tsx` (basic rules: power, trig, exp, ln; definite integrals; step-by-step) + `app/integrals/page.tsx` | 0.1 | Correct values on tests |
| 3.2 | New `components/calculators/MatrixSolver.tsx` (determinant, inverse, RREF via Gaussian elimination; Decimal.js) + `app/matrix/page.tsx` | 0.1 | 2×2/3×3 test cases pass |
| 3.3 | New `components/calculators/ProgrammerCalculator.tsx` (HEX/DEC/OCT/BIN sync, bitwise, 64-bit toggles) + `app/programmer/page.tsx` | 0.1 | Two's-complement tests pass |
| 3.4 | New `components/calculators/GraphingCalculator.tsx` (SVG Cartesian plot, root/extrema detection) + `app/graphing/page.tsx` — largest task, last in milestone | 0.1 | Plots f(x) interactively, responsive |

### M4 — Step-by-step derivations for Tier-2 solvers [P1, dep: 0.3]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 4.1 | AdvancedMathSolver: Decimal.js precision + StepByStepDerivation output (trig/log/exp/notation modes) | 0.3 | Each mode emits ≥3 derivation steps |
| 4.2 | PhysicsSolver + ChemistrySolver: add derivation steps + divide-by-zero/insufficient-input validation messages | 0.3 | No silent "—"/NaN results |
| 4.3 | StatsSolver: add sample-vs-population toggle (fixes /standard-deviation FAQ claim; currently population-only) + derivation | 0.3 | Bessel n−1 test passes |
| 4.4 | FractionCalcSolver: LCD prime-factor-tree steps per config promise; ProbabilitySolver: derivation steps | 0.3 | Steps visible in results |
### M5 — Institutional & reference pages [P1, no deps]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 5.1 | `app/about/page.tsx` (mission, accuracy methodology, precision engine explainer) | — | Metadata + canonical |
| 5.2 | `app/contact/page.tsx` (email/form link, no backend) | — | Metadata + canonical |
| 5.3 | `app/privacy/page.tsx` (client-side only data policy, FERPA/COPPA note) | — | Metadata + canonical |
| 5.4 | `app/terms/page.tsx` | — | Metadata + canonical |
| 5.5 | `app/accessibility/page.tsx` (WCAG 2.1 AA statement + feedback link) | — | Metadata + canonical |
| 5.6 | Footer: replace dead `/calculators` placeholder links (Governance, STEM Disciplines columns) with real routes from M2/M5 | 2.1–2.3, 5.1–5.5 | Zero dead links |
| 5.7 | `/tutorials`: expand 6 guide stubs into real content sections (keep existing links) | — | Each guide ≥1 paragraph + worked example |

### M6 — Technical SEO [P1, dep: all routes done]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 6.1 | `app/sitemap.ts` generated from ALL_CALCULATORS slugs + institutional pages | M2, M3, M5 | 43 URLs, valid XML |
| 6.2 | `app/robots.ts` (allow all, sitemap ref) | 6.1 | Valid robots.txt |
| 6.3 | JSON-LD: add FAQPage + WebApplication types (extract shared `components/ui/JsonLd.tsx` to dedupe the 9 copy-pasted script blocks) | — | Valid schema on spot-checked pages |
| 6.4 | PWA: `public/manifest.json` (Next.js version), manifest + icon metadata in layout, `public/` icons; reuse legacy-vanilla-pwa sw.js logic as Next-safe service worker | 0.4 | Installable, no console errors |
| 6.5 | `app/opengraph-image.tsx` brand image (3000×1690) | — | OG preview renders |

### M7 — Accessibility & responsive [P1, dep: 0.1]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 7.1 | Skip-to-content link in `app/layout.tsx` (main already has `#main-content`) | — | Screen-reader order correct |
| 7.2 | MobileTabBar: `aria-current="page"`; workbench: focus returns to display after AC/Enter | — | Keyboard-only pass |
| 7.3 | Contrast audit of `on-primary-container`/`surface-container` pairings on `bg-primary-container` headers | — | All pairs ≥ 4.5:1 |
| 7.4 | Responsive pass: keypad at 320px width, formula bars overflow-x, history tape mobile access (currently `hidden lg:block` only) | — | No horizontal scroll at 320/768/1024/1280 |

### M8 — Production verification gate [P0, dep: all]
| # | Task | Dep | Acceptance |
|---|---|---|---|
| 8.1 | Full `npm run build` — all 43 routes generated, zero TS errors | all | Build log clean |
| 8.2 | Full `npm test` — engine + solver suites green | M1, M4 | 0 failures |
| 8.3 | Lighthouse on `/` + one calculator page: Perf ≥ 90, A11y = 100, CLS = 0 | M7 | Report saved |
| 8.4 | Cross-browser manual pass (Chrome/Edge/Firefox): workbench, 3 wired solvers, 1 converter, keyboard + touch | M2 | No console errors |
| 8.5 | Final PROGRESS.md + README.md sync (README still describes vanilla PWA architecture — update to Next.js) | 8.1–8.4 | Docs match reality |

### Prompt 7 — Finish
| # | Task | Dep | Acceptance |
|---|---|---|---|
| ✅ 7.1 | **SEO**: canonical URLs, Open Graph tags, JSON-LD (WebApplication on tools, FAQPage from content, BreadcrumbList, CollectionPage on /calculators and /formulas) | all routes wired | `script/check.mjs` reports 0 failures; all routes have exactly one h1, unique title/description, appear in sitemap.xml, no broken internal links |
| ✅ 7.2 | **PWA & Public Assets**: organized `public/manifest.json`, `public/sw.js` (cache v2, network-first navigation strategy), `public/assets/icon-*.png`, `public/favicon.ico`; configured Next.js metadata and SW registration in `app/layout.tsx` | 0.4 | All assets in `public/`, manifest declared in metadata, zero TypeScript errors |
| ✅ 7.3 | **Sitemap deduplication**: fix duplicate root and converter entries in `app/sitemap.ts` | 7.1 | Exactly 43 distinct URLs in `sitemap.xml` |
| ✅ 7.4 | **scripts/check.mjs**: repair helper functions and verify all 43 routes (existence, 1 H1, unique title/desc, canonicals, no broken links, manifest & SW checks) | 7.2, 7.3 | `check.mjs` exits 0 with full PASS/FAIL breakdown (43/43 PASS) |
| ✅ 7.5 | **Accessibility & Build Gate**: run TypeScript + production build verification | 7.4 | Clean production build (48 static pages + dynamic /api/ai/explain route) |
| 7.6 | **Deploy Prep**: README and Git deployment freeze for GitHub & Vercel | 7.5 | Docs updated, clean git status |

- **Priority**: P0 deployment preparation
- **Dependencies**: All routes verified (43/43), TypeScript clean, build clean
- **Next exact implementation step**: Git commit and push to GitHub, then import repository into Vercel.

## Current Status (Audited 2026-11-29)
1. ✅ **.gitignore**: Created with exclusions for `node_modules/`, `.next/`, `out/`, `build_*.txt`, logs, and environment secrets (`.env*` excluded, `.env.example` preserved).
2. ✅ **Public Assets & PWA**: `public/` directory created with `manifest.json`, `sw.js` (v2 cache), `favicon.ico`, and `assets/icon-*.png`. `app/layout.tsx` configured with `manifest: '/manifest.json'`, icons, and service worker registration.
3. ✅ **FreeLLMAPI AI Integration**:
   - `.env` and `.env.example` configured with `OPENAI_BASE_URL=http://127.0.0.1:3001/v1`, API key, and `OPENAI_MODEL=auto`.
   - `lib/ai/client.ts`: Secure server-side OpenAI client wrapper with `generateMathExplanation()`.
   - `app/api/ai/explain/route.ts`: Serverless API route accepting calculator inputs, formula, and results.
   - `components/ai/AiExplanationCard.tsx`: Client-side UI component for on-demand math explanations.
   - Wired into `QuadraticSolver.tsx`, `ExpressionSolver.tsx`, `ParameterMatrix.tsx`, and `ScientificCalculatorWorkbench.tsx`.
4. ✅ **Sitemap Deduplication**: `app/sitemap.ts` deduplicated via canonical URL mapping (43 distinct canonical URLs).
5. ✅ **Verification Gate (`scripts/check.mjs`)**: Fully repaired and validated across all 43 routes with 100% PASS rate.
6. ✅ **Build Verification**: `npx tsc --noEmit` clean (0 errors), `npm run build` compiled 48 static pages and dynamic `/api/ai/explain` route with 0 errors.
