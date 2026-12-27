import type { Metadata } from 'next';
import FinalGradeSolver from '@/components/calculators/FinalGradeSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Final Grade Calculator & Exam Score Solver',
  'Calculate the exact score you need on your final exam to achieve your desired course grade based on your current average and syllabus exam weight.',
  '/calculators/final-grade'
);

export default function FinalGradePage() {
  return (
    <CalcPageShell
      title="Final Grade Calculator"
      h1="Final Grade Calculator"
      intro="Determine the exact score needed on your final exam to reach your target course grade, with projected outcome scenarios."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Final Grade Calculator' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="F = \frac{\text{Desired} - \text{Current} \times (1 - W)}{W}" />
        </div>
      }
      calculator={<FinalGradeSolver />}
      faqs={[
        {
          q: 'How is the required final exam score calculated?',
          a: 'Your current grade contributes (1 − W) of your total course grade, while the final exam contributes W (weight as a decimal). Solving for the final score gives F = (Desired − Current × (1 − W)) / W.',
        },
        {
          q: 'What if the required score is above 100%?',
          a: 'A result above 100% means the target grade cannot be reached without extra credit or grade curving.',
        },
      ]}
      related={[
        { href: '/calculators/average', label: 'Average Calculator' },
        { href: '/percentage', label: 'Percentage Calculator' },
        { href: '/statistics', label: 'Statistics Calculator' },
        { href: '/academic-integrity', label: 'Academic Integrity Policy' },
      ]}
      jsonLd={{
        name: 'Final Grade Calculator',
        url: 'https://calcbucket.com/calculators/final-grade',
      }}
    />
  );
}
