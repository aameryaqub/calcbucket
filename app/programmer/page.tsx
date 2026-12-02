import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ProgrammerCalculator from '@/components/calculators/ProgrammerCalculator';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: '64-Bit Programmer Calculator — HEX, DEC, OCT, BIN',
  description: 'Synchronized base conversion with 64 clickable bit toggles. Supports bitwise AND, OR, XOR, NOT, shifts, and two\'s complement. Free for US computer science students.',
  alternates: { canonical: 'https://calcbucket.com/programmer' },
  openGraph: {
    title: 'Programmer Calculator — CalcBucket',
    description: '64-bit HEX/DEC/OCT/BIN converter with bit toggles and bitwise operations.',
    url: 'https://calcbucket.com/programmer',
  },
};

export default function ProgrammerPage() {
  return (
    <CalcPageShell
      title="64-Bit Programmer Calculator"
      h1="64-Bit Programmer Calculator"
      intro="Convert between hexadecimal, decimal, octal, and binary with synchronized inputs. 64 clickable bit toggles for direct bit manipulation. Supports bitwise operations and two's complement arithmetic."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Programmer' }]}
      formulaBar={<KaTeXBlock latex="\\text{HEX} \\leftrightarrow \\text{DEC} \\leftrightarrow \\text{OCT} \\leftrightarrow \\text{BIN} \\quad | \\quad \\text{AND, OR, XOR, NOT, SHL, SHR, SAR}" displayMode />}
      calculator={<ProgrammerCalculator />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Bitwise Operations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">AND ( & )</h3>
              <p className="text-on-surface/70 font-mono">1 & 1 = 1, else 0 — masks bits</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">OR ( | )</h3>
              <p className="text-on-surface/70 font-mono">0 | 0 = 0, else 1 — sets bits</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">XOR ( ^ )</h3>
              <p className="text-on-surface/70 font-mono">Bits differ = 1, same = 0 — toggles</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">NOT ( ~ )</h3>
              <p className="text-on-surface/70 font-mono">Flips all bits — one's complement</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">SHL ( \u00AB )</h3>
              <p className="text-on-surface/70 font-mono">Shift left — multiplies by 2ⁿ</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">SHR/SAR</h3>
              <p className="text-on-surface/70 font-mono">Logical/Arithmetic right shift</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'How many bits are supported?', a: '64 bits (bits 63 down to 0). All bases show the full 64-bit representation.' },
        { q: 'What is two\'s complement?', a: 'For signed integers, negative numbers are represented as ~x + 1. The calculator shows both signed and unsigned interpretations.' },
        { q: 'What\'s the difference between SHR and SAR?', a: 'SHR (logical) fills with 0s. SAR (arithmetic) preserves the sign bit for signed division by powers of 2.' },
      ]}
      related={[
        { href: '/scientific-notation', label: 'Scientific Notation Calculator' },
        { href: '/exponents', label: 'Exponent & Power Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      jsonLd={{
        name: '64-Bit Programmer Calculator',
        description: 'Synchronized HEX, DEC, OCT, BIN with 64-bit toggles and bitwise logic operations.',
      }}
    />
  );
}