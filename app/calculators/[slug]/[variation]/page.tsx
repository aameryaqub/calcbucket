import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CalcPageShell from '@/components/templates/CalcPageShell';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import OhmsLawSolver from '@/components/calculators/OhmsLawSolver';
import QuadraticSolver from '@/components/calculators/QuadraticSolver';
import UnitConverter from '@/components/calculators/UnitConverter';
import {
  PSEO_VARIATIONS,
  buildSeoMetadata,
  validatePseoDataset,
  type ProgrammaticVariationEntry,
} from '@/data/calculators-seo';

export const dynamicParams = false;

export function generateStaticParams() {
  const check = validatePseoDataset();
  if (!check.valid) {
    throw new Error(`pSEO quality gate failed:\n${check.errors.join('\n')}`);
  }
  return PSEO_VARIATIONS.map(v => ({
    slug: v.parentSlug,
    variation: v.variation,
  }));
}

function findVariation(slug: string, variation: string): ProgrammaticVariationEntry | undefined {
  return PSEO_VARIATIONS.find(v => v.parentSlug === slug && v.variation === variation);
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string; variation: string };
}): Promise<Metadata> {
  const entry = findVariation(params.slug, params.variation);
  if (!entry) return {};
  return buildSeoMetadata(entry);
}

function renderPreconfiguredWidget(entry: ProgrammaticVariationEntry) {
  const cfg = entry.preselectedConfig;
  if (cfg.widget === 'ohms-law' && cfg.ohmsLaw) {
    return (
      <OhmsLawSolver
        initialSolveFor={cfg.ohmsLaw.solveFor}
        initialValues={cfg.ohmsLaw.values}
      />
    );
  }
  if (cfg.widget === 'quadratic' && cfg.quadratic) {
    return (
      <QuadraticSolver
        initialA={cfg.quadratic.a}
        initialB={cfg.quadratic.b}
        initialC={cfg.quadratic.c}
      />
    );
  }
  if (cfg.widget === 'unit-converter' && cfg.unitConverter) {
    return (
      <UnitConverter
        category={cfg.unitConverter.category}
        initialFromIdx={cfg.unitConverter.fromIndex}
        initialToIdx={cfg.unitConverter.toIndex}
        initialInput={cfg.unitConverter.initialInput}
      />
    );
  }
  return null;
}

export default function ProgrammaticVariationPage({
  params,
}: {
  params: { slug: string; variation: string };
}) {
  const entry = findVariation(params.slug, params.variation);
  if (!entry) notFound();

  const theorySection = (
    <div className="space-y-8">
      {/* How to Use */}
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-3">
        <h2 className="font-headline text-xl font-bold text-on-surface">
          How to Use This Calculator
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-on-surface/80">
          {entry.howToUse.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Formula & Variables */}
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
        <h2 className="font-headline text-xl font-bold text-on-surface">
          Formula &amp; Mathematical Derivation
        </h2>
        <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/60 overflow-x-auto">
          <KaTeXBlock math={entry.formulaLatex} displayMode />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {entry.variablesExplanation.map(v => (
            <div key={v.symbol} className="border border-outline-variant/60 rounded-xl p-3.5 bg-surface-container-lowest">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-sm text-primary">{v.name}</span>
                {v.unit && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-brand-50 text-brand-500">
                    {v.unit}
                  </span>
                )}
              </div>
              <p className="text-xs text-on-surface/70">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-Step Worked Example */}
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-3">
        <h2 className="font-headline text-xl font-bold text-on-surface">
          Step-by-Step Worked Example
        </h2>
        <h3 className="font-semibold text-base text-primary">{entry.workedExample.title}</h3>
        <p className="text-sm text-on-surface/80 font-medium">{entry.workedExample.problem}</p>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
          {entry.workedExample.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <div className="text-sm font-mono font-bold text-secondary">
          Result: {entry.workedExample.answer}
        </div>
      </section>

      {/* Real-World STEM Applications */}
      <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-3">
        <h2 className="font-headline text-xl font-bold text-on-surface">
          Real-World STEM Applications
        </h2>
        <ul className="list-disc list-inside space-y-2 text-sm text-on-surface/80">
          {entry.useCases.map((uc, i) => (
            <li key={i}>{uc}</li>
          ))}
        </ul>
      </section>
    </div>
  );

  return (
    <CalcPageShell
      title={entry.metaTitle}
      h1={entry.h1}
      intro={entry.metaDescription}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: entry.disciplineHub.label, href: entry.disciplineHub.href },
        { label: entry.h1 },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math={entry.formulaLatex} />
        </div>
      }
      calculator={renderPreconfiguredWidget(entry)}
      aeo={{
        definition: entry.metaDescription,
        formulaLatex: entry.formulaLatex,
        steps: entry.howToUse.slice(0, 3),
      }}
      theorySection={theorySection}
      faqs={entry.faqs}
      related={entry.relatedSlugs}
      disciplineHub={entry.disciplineHub}
      jsonLd={{
        '@type': 'WebApplication',
        name: entry.h1,
        url: `https://calcbucket.com${entry.slug}`,
        description: entry.metaDescription,
      }}
    />
  );
}
