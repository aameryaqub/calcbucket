import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import StatsSolver from '@/components/calculators/StatsSolver';

export const metadata: Metadata = {
  title: 'Standard Deviation Calculator — Population & Sample',
  description: 'Calculate population and sample standard deviation and variance for any data set. Free for US statistics students.',
  alternates: { canonical: 'https://calcbucket.com/standard-deviation' },
};

export default function StdDevPage() {
  return (
    <CalcPageShell
      title="Standard Deviation Calculator" h1="Standard Deviation Calculator"
      intro="Compute population standard deviation (σ), variance (σ²), and all descriptive statistics for your data set."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Standard Deviation' }]}
      calculator={<StatsSolver />}
      faqs={[
        { q: 'Population vs sample standard deviation?', a: 'Population std dev divides by N; sample std dev divides by N−1 (Bessel\'s correction). This calculator uses population std dev.' },
        { q: 'What does a low standard deviation mean?', a: 'A low σ means data points cluster close to the mean. A high σ means values are more spread out.' },
      ]}
      related={[{ href: '/statistics', label: 'Descriptive Statistics' }, { href: '/probability', label: 'Probability Calculator' }]}
    />
  );
}
