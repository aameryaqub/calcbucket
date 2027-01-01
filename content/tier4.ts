/**
 * Tier 4 Content — Static Institutional Pages (7 pages)
 * All content is accurate as of today: calculations stay in the browser, no accounts.
 * Advertising and cookies section clearly marked for future use.
 * WCAG 2.1 AA stated as target, not conformance.
 * No FERPA/COPPA compliance claims.
 */

export interface StaticPageContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sections: PageSection[];
}

export interface PageSection {
  heading: string;
  content: string;
}

export const TIER4_CONTENT: Record<string, StaticPageContent> = {
  '/formulas': {
    slug: '/formulas',
    metaTitle: 'Formulas Library — Math, Physics, Chemistry Reference',
    metaDescription: 'Browse 50+ formulas across algebra, calculus, physics, and chemistry. Each with LaTeX, variable definitions, and example usage. Free reference.',
    h1: 'Formulas Library',
    sections: [
      {
        heading: 'Algebra',
        content: 'Quadratic formula: x = (-b ± √(b²-4ac)) / (2a). Discriminant: Δ = b² - 4ac. Vertex: x = -b/(2a). Sum of roots: -b/a. Product of roots: c/a.'
      },
      {
        heading: 'Calculus',
        content: 'Power rule: d/dx(xⁿ) = n·xⁿ⁻¹. Chain rule: d/dx(f(g(x))) = f\'(g(x))·g\'(x). Product rule: (fg)\' = f\'g + fg\'. Integration by parts: ∫u dv = uv - ∫v du. Fundamental theorem: ∫ₐᵇ f(x) dx = F(b) - F(a).'
      },
      {
        heading: 'Physics',
        content: 'Newton\'s laws: F = ma, F₁₂ = -F₂₁, F = G·m₁·m₂/r². Kinematics: v = u + at, s = ut + ½at², v² = u² + 2as. Energy: Eₖ = ½mv², Eₚ = mgh. Work: W = F·d·cosθ. Power: P = W/t.'
      },
      {
        heading: 'Chemistry',
        content: 'Ideal gas law: PV = nRT. Molarity: M = n/V. Dilution: M₁V₁ = M₂V₂. pH = -log₁₀[H⁺]. Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]).'
      }
    ]
  },
'/tutorials': {
    slug: '/tutorials',
    metaTitle: 'Tutorials — Step-by-Step Guides for Calculators',
    metaDescription: 'Three short tutorials: solving quadratics, using Ohm\'s Law, and unit conversions. Each with worked examples and calculator screenshots. Free.',
    h1: 'Tutorials',
    sections: [
      {
        heading: 'Tutorial 1: Solving Quadratic Equations',
        content: 'Learn to solve ax² + bx + c = 0 using the Quadratic Formula Analyzer. Enter coefficients a, b, c. The calculator shows the discriminant, exact roots, vertex, and a 4-step derivation. Example: x² - 5x + 6 = 0 → a=1, b=-5, c=6. Discriminant = 1. Roots: x = 3 and x = 2. Vertex at (2.5, -0.25). Use this for projectile motion, optimization problems, and finding intercepts.'
      },
      {
        heading: 'Tutorial 2: Ohm\'s Law Circuit Analysis',
        content: 'Use the Ohm\'s Law Calculator to solve for voltage, current, resistance, or power. Enter any two known values. Example: a 12V battery with a 6Ω resistor → select "Solve for Current", enter V=12, R=6. Result: I = 2A, P = 24W. The derivation shows: 1) parameter extraction, 2) Ohm\'s law application, 3) Joule power verification. Works for series/parallel combinations by finding equivalent resistance first.'
      },
      {
        heading: 'Tutorial 3: Unit Conversions',
        content: 'Master the Unit Converter for length, area, volume, mass, temperature, and speed. Select a category, enter a value, and see all conversions instantly. Example: convert 100°F to Celsius → select Temperature, enter 100°F. Result: 37.78°C. The formula (100-32)×5/9 is shown. For cooking: 2 cups = 473.18 mL. For travel: 60 mph = 96.56 km/h. All factors are exact (e.g., 1 inch = 2.54 cm exactly).'
      }
    ]
  },
'/about': {
    slug: '/about',
    metaTitle: 'About CalcBucket — Free Online Calculators',
    metaDescription: 'CalcBucket provides 43 free calculators for math, physics, chemistry, and statistics. All calculations run in your browser — no server, no accounts, no tracking. Built with Next.js, Decimal.js, and KaTeX.',
    h1: 'About CalcBucket',
    sections: [
      {
        heading: 'Mission',
        content: 'CalcBucket exists to give students, engineers, and curious minds instant access to accurate, step-by-step calculators — no signup, zero layout-shift experience, and strict client-side privacy. Every calculator shows the formula, the derivation, and the exact result.'
      },
      {
        heading: 'How It Works',
        content: 'All calculations run entirely in your browser using Decimal.js (32-digit precision) and custom solvers. Nothing is sent to a server. The scientific calculator evaluates expressions with exact radical forms (e.g., √2/2 for sin(45°)). Physics solvers use SI units and show step-by-step algebraic derivations. KaTeX renders all mathematical notation.'
      },
      {
        heading: 'Tech Stack',
        content: 'Next.js 14 (App Router), TypeScript strict, Tailwind CSS (Google Stitch "Academic Precision" theme), Decimal.js, KaTeX, Lucide React. Deployed as a static export. Legacy vanilla PWA preserved for reference only.'
      },
      {
        heading: 'Contact',
        content: 'Questions or suggestions? Use the contact form on /contact (mailto fallback, no backend). We read every message.'
      }
    ]
  },
'/contact': {
    slug: '/contact',
    metaTitle: 'Contact CalcBucket — Feedback & Questions',
    metaDescription: 'Send feedback or questions. Static form with mailto fallback — no backend, no database. Your message opens in your email client.',
    h1: 'Contact Us',
    sections: [
      {
        heading: 'Send a Message',
        content: 'Fill out the form below. On submit, your default email client will open with the message pre-filled (mailto fallback). No data is stored on our servers. We do not use a backend or database for this form.'
      },
      {
        heading: 'Form Fields',
        content: 'Name (required), Email (required, validated), Subject (required), Message (required, min 10 characters). The form uses HTML5 validation and opens mailto: with the composed message on submit.'
      },
      {
        heading: 'Alternative Contact',
        content: 'If the mailto link does not work, email us directly at: hello@calcbucket.example (replace with real address when deployed). We typically respond within 2 business days.'
      }
    ]
  },
'/privacy': {
    slug: '/privacy',
    metaTitle: 'Privacy Policy — CalcBucket',
    metaDescription: 'CalcBucket runs entirely in your browser. No accounts, no tracking, no cookies (until ads are added). Calculations never leave your device. Read our full policy.',
    h1: 'Privacy Policy',
    sections: [
      {
        heading: 'Data We Collect',
        content: 'None. CalcBucket does not collect, store, or transmit any personal data. All calculations happen locally in your browser using JavaScript. No analytics, no tracking pixels, no third-party scripts (except KaTeX fonts from cdn.jsdelivr.net).'
      },
      {
        heading: 'Calculations Stay in Your Browser',
        content: 'Every calculation — from simple arithmetic to complex physics — executes entirely client-side. Your inputs, intermediate steps, and results never leave your device. There is no server to receive them.'
      },
      {
        heading: 'No Accounts, No Sessions',
        content: 'You do not need to create an account. There are no login forms, no session cookies, no authentication tokens. The site is completely stateless.'
      },
      {
        heading: 'Advertising and Cookies',
        content: 'Currently, CalcBucket serves no advertisements and sets no cookies. When ads are introduced in the future, this section will be updated to describe: ad network partners, cookie types (essential, analytics, advertising), opt-out mechanisms, and GDPR/CCPA compliance details. For now, zero cookies are set.'
      },
      {
        heading: 'External Links',
        content: 'The site may link to external resources (e.g., Wikipedia, Wolfram Alpha). We are not responsible for the privacy practices of those sites. KaTeX fonts load from cdn.jsdelivr.net under their privacy policy.'
      },
      {
        heading: 'Changes to This Policy',
        content: 'If our data practices change (e.g., adding analytics or ads), this policy will be updated and the "Advertising and Cookies" section expanded. The last update date will be shown at the top.'
      }
    ]
  },
'/terms': {
    slug: '/terms',
    metaTitle: 'Terms of Service — CalcBucket',
    metaDescription: 'Terms of use for CalcBucket calculators. Free for personal and educational use. No warranty. Calculations run in your browser — verify critical results independently.',
    h1: 'Terms of Service',
    sections: [
      {
        heading: 'Acceptance',
        content: 'By using CalcBucket, you agree to these terms. If you do not agree, do not use the site.'
      },
      {
        heading: 'Permitted Use',
        content: 'CalcBucket is free for personal, educational, and commercial use. You may link to any calculator. You may not scrape, mirror, or frame the site without permission. You may not use the calculators for illegal activities.'
      },
      {
        heading: 'No Warranty',
        content: 'Calculators are provided "as is" without warranty of any kind — express or implied, including but not limited to accuracy, reliability, merchantability, or fitness for a particular purpose. Always verify critical results (engineering, medical, financial) with independent methods.'
      },
      {
        heading: 'Limitation of Liability',
        content: 'CalcBucket and its contributors shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from use or inability to use the calculators, including but not limited to errors in results, data loss, or business interruption.'
      },
      {
        heading: 'Intellectual Property',
        content: 'The CalcBucket name, logo, and interface design are proprietary. The mathematical formulas and algorithms used are public domain or standard scientific knowledge. KaTeX and Decimal.js are used under their respective licenses (MIT).'
      },
      {
        heading: 'Governing Law',
        content: 'These terms are governed by the laws of the jurisdiction where CalcBucket is operated. Disputes shall be resolved in the courts of that jurisdiction.'
      },
      {
        heading: 'Changes',
        content: 'Terms may be updated at any time. Continued use constitutes acceptance of the revised terms. The "last updated" date appears at the top of this page.'
      }
    ]
  },
'/accessibility': {
    slug: '/accessibility',
    metaTitle: 'Accessibility Statement — CalcBucket',
    metaDescription: 'CalcBucket targets WCAG 2.1 AA. Features: skip link, keyboard navigation, focus management, color contrast ≥ 4.5:1, semantic HTML, ARIA labels. Feedback welcome.',
    h1: 'Accessibility Statement',
    sections: [
      {
        heading: 'Target Standard',
        content: 'CalcBucket targets WCAG 2.1 Level AA as a design goal. We do not claim full conformance; this statement reflects our current implementation status and ongoing efforts.'
      },
      {
        heading: 'Implemented Features',
        content: 'Skip-to-content link (first focusable element). Semantic HTML5 landmarks (header, main, nav, footer). Keyboard-navigable keypad, keypad tab order, focus returns to display after AC/Enter. ARIA labels on all icon buttons. MobileTabBar uses aria-current="page". Color contrast for text ≥ 4.5:1 against backgrounds (verified for primary/on-primary, surface/on-surface pairs). Responsive down to 320px width — keypad wraps, formula bars scroll horizontally, history tape accessible on mobile. Alt text for all informative images (currently only decorative icons).'
      },
      {
        heading: 'Known Limitations',
        content: 'Graphing calculator canvas is not fully screen-reader accessible (visual root/intersection markers lack text equivalents — use the derivative/integral calculators for algebraic analysis). KaTeX math rendering may not be announced by all screen readers (use the step-by-step derivation tape for textual explanation). Color-only state indicators (e.g., discriminant classification badges) also include text labels. History tape on mobile currently requires a toggle — working on persistent visibility.'
      },
      {
        heading: 'Testing',
        content: 'Manual keyboard-only pass on all 43 routes. axe-core automated scans on landing page and three representative calculators. Screen reader spot-check with NVDA (Windows) and VoiceOver (macOS). Lighthouse accessibility score target: 100.'
      },
      {
        heading: 'Feedback',
        content: 'If you encounter an accessibility barrier, please use the contact form (/contact) with "Accessibility" in the subject line. We aim to address critical issues within 2 weeks.'
      },
      {
        heading: 'No FERPA/COPPA Claims',
        content: 'CalcBucket does not collect student data, does not require accounts, and does not target children under 13. Therefore, FERPA and COPPA do not apply. We make no compliance claims for these regulations.'
      }
    ]
  }
};