import { ALL_CALCULATORS, type CalculatorMetadata } from './calculators.config';

export interface CalculatorRegistryEntry {
  metadata: CalculatorMetadata;
  component: string;
  engineFn?: string;
  presets?: Record<string, any>;
  archetypeComponent?: string;
}

export const CALCULATOR_REGISTRY: Record<string, CalculatorRegistryEntry> = {
  scientific: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'scientific')!,
    component: 'ScientificCalculatorWorkbench',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'ExpressionSolver',
  },
  graphing: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'graphing')!,
    component: 'GraphingCalculator',
    engineFn: 'graphing',
    archetypeComponent: 'GraphPlot',
  },
  fractions: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'fractions')!,
    component: 'FractionCalcSolver',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'FractionTape',
  },
  matrix: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'matrix')!,
    component: 'MatrixCalculator',
    engineFn: 'matrix',
    archetypeComponent: 'MatrixGrid',
  },
  statistics: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'statistics')!,
    component: 'StatsSolver',
    engineFn: 'statistics',
    archetypeComponent: 'StatArray',
  },
  programmer: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'programmer')!,
    component: 'ProgrammerCalculator',
    engineFn: 'programmer',
    archetypeComponent: 'BitwiseRegister',
  },
  'equation-solver': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'equation-solver')!,
    component: 'EquationSolver',
    engineFn: 'solveSystem',
    archetypeComponent: 'ParameterMatrix',
  },

  quadratic: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'quadratic')!,
    component: 'QuadraticSolver',
    engineFn: 'solveQuadratic',
    archetypeComponent: 'ExpressionSolver',
  },
  'standard-deviation': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'standard-deviation')!,
    component: 'StatsSolver',
    engineFn: 'statistics',
    archetypeComponent: 'StatArray',
    presets: { mode: 'stddev' },
  },
  'mean-median-mode': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'mean-median-mode')!,
    component: 'StatsSolver',
    engineFn: 'statistics',
    archetypeComponent: 'StatArray',
    presets: { mode: 'mean-median-mode' },
  },
  probability: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'probability')!,
    component: 'ProbabilitySolver',
    engineFn: 'probability',
    archetypeComponent: 'ExpressionSolver',
  },
  trigonometry: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'trigonometry')!,
    component: 'AdvancedMathSolver',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'ExpressionSolver',
    presets: { mode: 'trig' },
  },
  logarithm: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'logarithm')!,
    component: 'AdvancedMathSolver',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'ExpressionSolver',
    presets: { mode: 'log' },
  },
  exponents: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'exponents')!,
    component: 'AdvancedMathSolver',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'ExpressionSolver',
    presets: { mode: 'exp' },
  },
  'scientific-notation': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'scientific-notation')!,
    component: 'AdvancedMathSolver',
    engineFn: 'evaluateExpression',
    archetypeComponent: 'ExpressionSolver',
    presets: { mode: 'scinot' },
  },
  'unit-converter': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'unit-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
  },
  percentage: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'percentage')!,
    component: 'FractionCalcSolver',
    engineFn: 'percentage',
    archetypeComponent: 'ExpressionSolver',
  },
  'ratio-calculator': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'ratio-calculator')!,
    component: 'FractionCalcSolver',
    engineFn: 'ratio',
    archetypeComponent: 'FractionTape',
  },
  derivatives: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'derivatives')!,
    component: 'DerivativeSolver',
    engineFn: 'derivative',
    archetypeComponent: 'ExpressionSolver',
  },
  integrals: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'integrals')!,
    component: 'IntegralSolver',
    engineFn: 'integral',
    archetypeComponent: 'ExpressionSolver',
  },

  'ohms-law': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'ohms-law')!,
    component: 'PhysicsSolver',
    engineFn: 'ohmsLaw',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'ohms-law' },
  },
  force: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'force-calculator')!,
    component: 'PhysicsSolver',
    engineFn: 'physics',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'force' },
  },
  energy: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'energy-calculator')!,
    component: 'PhysicsSolver',
    engineFn: 'physics',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'energy' },
  },
  acceleration: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'acceleration-solver')!,
    component: 'PhysicsSolver',
    engineFn: 'physics',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'acceleration' },
  },
  density: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'density-calculator')!,
    component: 'PhysicsSolver',
    engineFn: 'physics',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'density' },
  },
  pressure: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'pressure-calculator')!,
    component: 'PhysicsSolver',
    engineFn: 'physics',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'pressure' },
  },
  molarity: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'molarity-calculator')!,
    component: 'ChemistrySolver',
    engineFn: 'chemistry',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'molarity' },
  },
  'ideal-gas-law': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'ideal-gas-law')!,
    component: 'ChemistrySolver',
    engineFn: 'chemistry',
    archetypeComponent: 'ParameterMatrix',
    presets: { calcType: 'ideal-gas-law' },
  },

  length: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'length-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'length' },
  },
  area: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'area-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'area' },
  },
  volume: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'volume-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'volume' },
  },
  mass: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'mass-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'mass' },
  },
  temperature: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'temperature-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'temperature' },
  },
  speed: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'speed-converter')!,
    component: 'UnitConverter',
    engineFn: 'unitConvert',
    archetypeComponent: 'UnitConverter',
    presets: { category: 'speed' },
  },

  formulas: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'formulas')!,
    component: 'FormulasPage',
    archetypeComponent: 'ExpressionSolver',
  },
  tutorials: {
    metadata: ALL_CALCULATORS.find(c => c.id === 'tutorials')!,
    component: 'TutorialsPage',
    archetypeComponent: 'ExpressionSolver',
  },
  'complex-calculator': {
    metadata: ALL_CALCULATORS.find(c => c.id === 'complex-calculator')!,
    component: 'ComplexNumberSolver',
    engineFn: 'complex',
    archetypeComponent: 'ExpressionSolver',
  },
};

export function getCalculatorRegistry(slug: string): CalculatorRegistryEntry | undefined {
  return CALCULATOR_REGISTRY[slug];
}

export function getAllCalculatorSlugs(): string[] {
  return Object.keys(CALCULATOR_REGISTRY);
}

export function getCalculatorsByCategory(category: CalculatorMetadata['category']): CalculatorRegistryEntry[] {
  return Object.values(CALCULATOR_REGISTRY).filter(e => e.metadata.category === category);
}