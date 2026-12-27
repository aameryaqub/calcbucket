import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Academic Integrity Policy for STEM Study',
  'How CalcBucket supports transparent STEM learning, step-by-step verification, and responsible academic use for university students and educators.',
  '/academic-integrity'
);

export default function AcademicIntegrityPage() {
  return (
    <CalcPageShell
      title="Academic Integrity Policy"
      h1="Academic Integrity Policy"
      intro="CalcBucket is designed as a pedagogical verification tool—showing every intermediate algebraic, calculus, and physics step so students learn the underlying method."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Academic Integrity' },
      ]}
      calculator={
        <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6 text-sm text-on-surface/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">1. Deterministic &amp; Auditable Proofs</h2>
            <p>
              Every CalcBucket solver computes results using an arbitrary-precision mathematical engine rather than guessing outputs. Intermediate steps—such as discriminants, LCD factorizations, and RREF row operations—are displayed transparently so students can verify their own manual work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">2. Responsible Coursework Guidelines</h2>
            <p>
              Always follow your institution&apos;s and instructor&apos;s syllabus rules regarding calculators and computational aids. CalcBucket is intended for checking homework solutions, exploring sensitivity to parameter changes, and preparing for exams—not for unauthorized use during closed-book assessments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">3. Citing &amp; Exporting Work</h2>
            <p>
              Students and researchers can copy derivations in LaTeX or Markdown format for lab reports and study notes while maintaining full attribution to their own problem-solving process.
            </p>
          </section>
        </div>
      }
      related={[
        { href: '/privacy-policy', label: 'Student Data Privacy' },
        { href: '/accessibility', label: 'Accessibility Standards' },
        { href: '/constants', label: 'CODATA 2022 Constants' },
        { href: '/calculators', label: 'All Calculators' },
      ]}
    />
  );
}
