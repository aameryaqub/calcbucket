import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import StatsSolver from '@/components/calculators/StatsSolver';

export const metadata: Metadata = {
  title: 'Mean, Median & Mode Calculator',
  description: 'Find the mean, median, and mode of any data set instantly. Free for US math and statistics students.',
  alternates: { canonical: 'https://calcbucket.com/mean-median-mode' },
};

export default function MeanMedianModePage() {
  return (
    <CalcPageShell
      title="Mean, Median & Mode Calculator" h1="Mean, Median & Mode Calculator"
      intro="Enter your data set to find all three measures of central tendency plus descriptive statistics."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Mean, Median & Mode' }]}
      calculator={<StatsSolver />}
      faqs={[
        { q: 'What is the difference between mean and median?', a: 'The mean is the arithmetic average. The median is the middle value when sorted. The median is more resistant to outliers.' },
        { q: 'Can a data set have multiple modes?', a: 'Yes. If two or more values share the highest frequency, the calculator displays all of them.' },
      ]}
      related={[{ href: '/statistics', label: 'Descriptive Statistics' }, { href: '/standard-deviation', label: 'Standard Deviation' }]}
    />
  );
}
