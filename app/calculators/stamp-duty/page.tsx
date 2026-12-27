import type { Metadata } from 'next';
import StampDutySolver from '@/components/calculators/StampDutySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Stamp Duty Calculator & SDLT Tax Breakdown',
  'Calculate Stamp Duty Land Tax (SDLT) with band-by-band marginal tax breakdown, effective tax rate, and first-time buyer or additional property rates.',
  '/calculators/stamp-duty'
);

export default function StampDutyPage() {
  return (
    <CalcPageShell
      title="Stamp Duty Calculator"
      h1="Stamp Duty Calculator"
      intro="Calculate progressive property transfer tax band-by-band for standard buyers, first-time buyers, and additional properties."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Stamp Duty Calculator' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="\text{SDLT} = \sum_{k} \max\big(0, \min(P, U_k) - L_k\big) \times r_k" />
        </div>
      }
      calculator={<StampDutySolver />}
      faqs={[
        {
          q: 'Is Stamp Duty calculated on the entire price at one rate?',
          a: 'No. Like income tax, Stamp Duty uses progressive marginal bands—each rate only applies to the portion of the property price that falls within that band.',
        },
      ]}
      related={[
        { href: '/percentage', label: 'Percentage Calculator' },
        { href: '/ratio-calculator', label: 'Ratio Calculator' },
        { href: '/calculators/average', label: 'Average Calculator' },
        { href: '/calculators', label: 'All Calculators' },
      ]}
      jsonLd={{
        name: 'Stamp Duty Calculator',
        url: 'https://calcbucket.com/calculators/stamp-duty',
      }}
    />
  );
}
