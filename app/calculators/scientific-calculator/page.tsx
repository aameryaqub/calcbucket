import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';
import ScientificCalculatorWorkbench from '@/components/calculator/ScientificCalculatorWorkbench';
import { getCalculatorContent } from '@/content';
import type { CalculatorContent } from '@/content/tier1';
import { WorkedExamplesSection } from '@/components/templates/ContentSections';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

const content = getCalculatorContent('/') as CalculatorContent | undefined;

export const metadata: Metadata = calcPageMetadata(
  'Scientific Calculator Online (32-Digit Precision)',
  'Free online scientific calculator with 32-digit Decimal.js precision, exact radical trig forms, DEG/RAD modes, PEMDAS evaluation, and zero layout shift.',
  '/'
);

export default function ScientificCalculatorRoutePage() {
  return (
    <CalcPageShell
      title="Scientific Calculator"
      h1="Scientific Calculator Online"
      intro="Arbitrary-precision scientific calculator with 32-digit Decimal.js arithmetic, Casio fx-991ES PLUS & modern skins, and exact radical forms."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Scientific Calculator' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="\sin(\theta),\ \cos(\theta),\ \ln(x),\ \log_{10}(x),\ \sqrt{x},\ x^y" />
        </div>
      }
      calculator={<ScientificCalculatorWorkbench />}
      aeo={{
        definition:
          'A scientific calculator evaluates trigonometric, logarithmic, exponential, and algebraic expressions using strict PEMDAS precedence and 32-digit Decimal.js arithmetic, eliminating binary floating-point rounding errors.',
        formulaLatex: '\\sin(\\theta),\\ \\cos(\\theta),\\ \\ln(x),\\ \\log_{10}(x),\\ \\sqrt{x},\\ x^y',
        formulaText: 'PEMDAS: Parentheses -> Exponents -> Multiply/Divide -> Add/Subtract',
        steps: [
          'Choose DEG or RAD angle mode in the top navigation bar.',
          'Enter your expression using the keypad or your physical keyboard.',
          'Press = to evaluate with 32-digit precision and inspect exact radical forms.',
        ],
      }}
      theorySection={
        content?.workedExamples && content.workedExamples.length > 0 ? (
          <WorkedExamplesSection examples={content.workedExamples} />
        ) : undefined
      }
      faqs={content?.faqs}
      related={[
        { href: '/quadratic', label: 'Quadratic Formula' },
        { href: '/graphing', label: '2D Graphing Calculator' },
        { href: '/complex-calculator', label: 'Complex Numbers' },
        { href: '/physics/ohms-law', label: "Ohm's Law" },
      ]}
      relatedGuides={[
        'degrees-vs-radians-scientific-calculator-guide',
        'ieee-754-floating-point-vs-arbitrary-precision',
      ]}
      jsonLd={{
        name: 'CalcBucket Scientific Calculator',
        url: 'https://calcbucket.com',
        description:
          'Free online scientific calculator with 32-digit Decimal.js precision and step-by-step solutions.',
      }}
    />
  );
}
