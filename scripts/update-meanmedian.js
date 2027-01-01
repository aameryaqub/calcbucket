const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import StatsSolver from '@/components/calculators/StatsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Mean, Median & Mode Calculator - Central Tendency',
  description: 'Find the mean, median, and mode of any data set instantly with step-by-step solutions. Free for US math and statistics students.',
  alternates: { canonical: 'https://calcbucket.com/mean-median-mode' },
};

export default function MeanMedianModePage() {
  return (
    <CalcPageShell
      title="Mean, Median & Mode Calculator"
      h1="Mean, Median & Mode Calculator"
      intro="Enter your data set to find all three measures of central tendency plus descriptive statistics including range, min, and max."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Mean, Median & Mode' }]}
      formulaBar={<KaTeXBlock latex="Mean = Σxᵢ/n  |  Median = middle value (sorted)  |  Mode = most frequent value(s)" displayMode />}
      calculator={<StatsSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Measures of Central Tendency</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Mean (Average)</h3>
              <p className="text-on-surface/70 font-mono">x̄ = Σxᵢ / n</p>
              <p className="text-xs text-on-surface/60 mt-1">Sensitive to outliers</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Median</h3>
              <p className="text-on-surface/70 font-mono">Middle value (sorted)</p>
              <p className="text-xs text-on-surface/60 mt-1">Resistant to outliers</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Mode</h3>
              <p className="text-on-surface/70 font-mono">Most frequent value(s)</p>
              <p className="text-xs text-on-surface/60 mt-1">Can be multi-modal</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Find mean, median, mode of [3, 7, 7, 2, 9, 10, 7].</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Sorted: [2, 3, 7, 7, 7, 9, 10]</li>
              <li>Mean = (3+7+7+2+9+10+7)/7 = 45/7 ≈ 6.43</li>
              <li>Median = 4th value (middle) = 7</li>
              <li>Mode = 7 (appears 3 times)</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: Mean ≈ 6.43, Median = 7, Mode = 7</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is the difference between mean and median?', a: 'The mean is the arithmetic average (sum/count). The median is the middle value when sorted. The median is more resistant to outliers.' },
        { q: 'Can a data set have multiple modes?', a: 'Yes. If two or more values share the highest frequency, the calculator displays all of them (bimodal, trimodal, etc.).' },
        { q: 'When should I use median instead of mean?', a: 'Use median when data has outliers or is skewed. For example, income data typically uses median because billionaires skew the mean.' },
        { q: 'What if no value repeats in the data set?', a: 'If all values are unique, there is no mode. The calculator will indicate "no mode".' },
        { q: 'How does the calculator handle even-numbered data sets for median?', a: 'For even n, the median is the average of the two middle values. E.g., [1,2,3,4] → median = (2+3)/2 = 2.5.' },
      ]}
      related={[
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/standard-deviation', label: 'Standard Deviation' },
        { href: '/probability', label: 'Probability Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Mean, Median & Mode Calculator', description: 'Central tendency measures with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\mean-median-mode\\page.tsx', content);
console.log('Updated: mean-median-mode/page.tsx');