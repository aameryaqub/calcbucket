import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import StatsSolver from '@/components/calculators/StatsSolver';

export const metadata: Metadata = {
  title: 'Descriptive Statistics Calculator — Mean, Median, Std Dev',
  description: 'Compute mean, median, mode, standard deviation, variance, quartiles and IQR for any data set. Free for US statistics students.',
  alternates: { canonical: 'https://calcbucket.com/statistics' },
};

export default function StatisticsPage() {
  return (
    <CalcPageShell
      title="Descriptive Statistics Calculator" h1="Descriptive Statistics Calculator"
      intro="Enter a data set to compute mean, median, mode, standard deviation, variance, min, max, quartiles and IQR."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Statistics' }]}
      calculator={<StatsSolver />}
      faqs={[
        { q: 'What is standard deviation?', a: 'Standard deviation (σ) measures how spread out values are from the mean. CalcBucket computes population standard deviation.' },
        { q: 'What is IQR?', a: 'The Interquartile Range (Q3 − Q1) measures the spread of the middle 50% of your data, resistant to outliers.' },
      ]}
      related={[{ href: '/probability', label: 'Probability Calculator' }, { href: '/mean-median-mode', label: 'Mean Median Mode' }, { href: '/standard-deviation', label: 'Standard Deviation Solver' }]}
    />
  );
}
