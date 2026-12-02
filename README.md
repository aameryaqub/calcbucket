# CalcBucket — High-Precision Scientific Calculator Portal

> **The Next-Generation Online Scientific Calculator & Step-by-Step Solver.**  
> Built for students, engineers, and researchers with zero ads that shift layout, authentic **Casio fx-991ES PLUS** hardware skin emulation, and 100% free LaTeX math derivations.

---

## 🌟 Key Features

1. **Dual-Mode User Interface:**
   * **Modern Minimalist Skin:** Clean, responsive, glassmorphic layout with OLED Dark Mode (`#0d1117`) and crisp Light Mode.
   * **Casio fx-991ES PLUS Emulator Skin:** Replicates the iconic natural textbook layout, gold `SHIFT` key, purple `ALPHA` key, blue function keys, and orange `AC`/`DEL` keys.
2. **Arbitrary-Precision Arithmetic:**
   * Eliminates the IEEE 754 floating-point trap (`0.1 + 0.2 === 0.30000000000000004`) via `Decimal.js` (32-digit precision).
3. **Transparent Step-by-Step Mathematical Derivations:**
   * Instant pedagogical breakdown formatted in LaTeX via **KaTeX**.
   * One-click **Copy as LaTeX**, **Copy as Markdown**, and **Print / Save as PDF Homework Sheet**.
4. **Desktop Keyboard & Numpad Listener:**
   * Full keyboard navigation: numeric keypad (`0-9`, `+`, `-`, `*`, `/`), `Enter` for `=`, `Backspace` for `DEL`, `Escape` for `AC`.
   * Hotkeys: `s` for $\sin$, `c` for $\cos$, `t` for $\tan$, `l` for $\ln$, `p` for $\pi$, `r` for $\sqrt{}$.
5. **Stateful URL Sharing:**
   * Share any formula or problem instantly: `https://calcbucket.com/?calc=sin(45)+sqrt(16)`
6. **Progressive Web App (PWA):**
   * Works 100% offline in school classrooms, planes, or areas with poor internet connection.
7. **SEO & Core Web Vitals Ready:**
   * Zero layout shift (**CLS = 0.00**).
   * Valid JSON-LD structured data for `SoftwareApplication`, `WebApplication`, and `FAQPage`.

---

## 📁 Project Architecture (Next.js 14 App Router)

```
calcbucket.com/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage (Scientific Calculator Workbench)
│   ├── layout.tsx                # Root layout with providers, metadata
│   ├── globals.css               # Tailwind + design tokens
│   ├── sitemap.ts                # Dynamic sitemap.xml generation
│   ├── robots.ts                 # Robots.txt generation
│   ├── calculators/              # Calculator directory page
│   ├── converters/[slug]/        # Dynamic unit converter routes (6)
│   ├── physics/                  # Physics calculators (6)
│   ├── chemistry/                # Chemistry calculators (2)
│   ├── algebra/                  # Algebra calculators
│   ├── formulas/                 # Formula reference library
│   ├── tutorials/                # Learning guides
│   ├── graphing/                 # 2D graphing calculator
│   ├── derivatives/              # Derivative calculator
│   ├── integrals/                # Integral calculator
│   ├── complex-calculator/       # Complex number calculator
│   ├── matrix/                   # Matrix & linear algebra
│   ├── statistics/               # Descriptive statistics
│   ├── programmer/               # 64-bit programmer calculator
│   ├── fractions/                # Fraction calculator
│   ├── percentage/               # Percentage calculator
│   ├── ratio-calculator/         # Ratio/proportion calculator
│   ├── trigonometry/             # Trigonometry calculator
│   ├── logarithm/                # Logarithm calculator
│   ├── exponents/                # Exponents calculator
│   ├── scientific-notation/      # Scientific notation
│   ├── unit-converter/           # Main unit converter hub
│   ├── standard-deviation/       # Standard deviation
│   ├── mean-median-mode/         # Mean/median/mode
│   ├── probability/              # Probability calculator
│   ├── quadratic/                # Quadratic formula analyzer
│   ├── about/                    # About page
│   ├── contact/                  # Contact form
│   ├── privacy/                  # Privacy policy
│   ├── terms/                    # Terms of service
│   └── accessibility/            # Accessibility statement
├── components/
│   ├── calculator/               # Calculator workbench & solvers
│   ├── calculators/              # Individual calculator components
│   ├── templates/                # Page templates (CalcPageShell)
│   ├── ui/                       # Reusable UI components
│   └── archetypes/               # Calculator archetype components
├── config/
│   └── calculators.config.ts     # Calculator registry (43 entries)
├── content/
│   ├── tier1.ts                  # Tier 1 calculator content
│   ├── tier2.ts                  # Tier 2 calculator content
│   └── tier3.ts                  # Tier 3 calculator content
├── lib/
│   └── engine/                   # Mathematical engine (Decimal.js)
├── public/                       # Static assets (manifest.json, icons, sw.js)
├── scripts/
│   └── check.mjs                 # Post-build verification script
├── legacy-vanilla-pwa/           # Legacy vanilla PWA (reference only)
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind + design tokens
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

---

## 🚀 How to Run Locally

### Development Server
```bash
npm install
npm run dev
```
Open http://localhost:3000

### Production Build (Static Export for Cloudflare Pages)
```bash
npm run build
```
Output directory: `out/` (configured via `output: 'export'` in next.config.mjs)

### TypeScript Check
```bash
npx tsc --noEmit
```

### Run Verification Script
```bash
node scripts/check.mjs
```
Validates all 43 routes for: HTML existence, exactly one H1, unique title/description, sitemap inclusion, no broken internal links.

---

## 🌐 Deploy to Cloudflare Pages (Recommended)

### Automatic Deployment (Git Integration)
1. Push repository to GitHub/GitLab
2. In Cloudflare Pages dashboard: **Create a project** → Connect repository
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (repository root)
4. Deploy!

### Manual Deployment (Wrangler CLI)
```bash
npm run build
npx wrangler pages deploy out --project-name=calcbucket
```

### Environment Variables (if needed)
No environment variables required for core functionality.

---

## 🌐 Deploy to Vercel / Netlify

* **Vercel:** Import repository, framework preset: **Next.js**, output directory: `out` (auto-detected)
* **Netlify:** Build command: `npm run build`, Publish directory: `out`

---

## 📋 Verification Checklist (Pre-Deploy)

Run `node scripts/check.mjs` after build. Expected results:
- ✅ 37 routes tested (HTML found in build output)
- ✅ All 37 have exactly one `<h1>`
- ✅ All 37 have unique `<title>` and meta description
- ✅ All 43 routes (including 6 dynamic) in sitemap.ts
- ✅ No broken internal links
- ⚠️ 6 dynamic converter routes: NOT TESTED (require static export build)

---

## 📄 License
© 2026 CalcBucket. All rights reserved.
