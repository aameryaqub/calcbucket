import type { Metadata } from 'next';
import StatsSolver from '@/components/calculators/StatsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Average Calculator — Mean, Median & Mode',
  'Compute the arithmetic mean (average), median, mode, sum, range, and standard deviation of any numerical dataset with instant step-by-step math.',
  '/calculators/average'
);

export default function AverageCalculatorPage() {
  return (
    <CalcPageShell
      title="Average Calculator"
      h1="Average Calculator"
      intro="Calculate the arithmetic mean, median, mode, sum, and spread of any numerical dataset with step-by-step derivations."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Average Calculator' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i" />
        </div>
      }
      calculator={<StatsSolver />}
      faqs={[
        {
          q: 'What is the difference between mean and median?',
          a: 'The arithmetic mean is the sum of all values divided by the count, whereas the median is the middle value when the dataset is sorted. The median is more resistant to extreme outliers.',
        },
      ]}
      related={[
        { href: '/mean-median-mode', label: 'Mean, Median & Mode' },
        { href: '/standard-deviation', label: 'Standard Deviation' },
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/calculators/final-grade', label: 'Final Grade Calculator' },
      ]}
      jsonLd={{
        name: 'Average Calculator',
        url: 'https://calcbucket.com/calculators/average',
      }}
    />
  );
}
