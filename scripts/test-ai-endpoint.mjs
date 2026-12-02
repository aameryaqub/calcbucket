import { generateMathExplanation } from '../lib/ai/client.ts';

async function test() {
  console.log('Testing generateMathExplanation with FreeLLMAPI...');
  try {
    const explanation = await generateMathExplanation({
      calculatorName: 'Quadratic Equation Solver',
      inputs: { a: 1, b: -5, c: 6 },
      formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
      result: 'x₁ = 3, x₂ = 2',
      steps: [
        'Discriminant Δ = (-5)² - 4(1)(6) = 25 - 24 = 1',
        'x = (5 ± √1) / 2',
        'x₁ = (5 + 1) / 2 = 3',
        'x₂ = (5 - 1) / 2 = 2',
      ],
      topic: 'Factoring and Parabola Roots',
    });

    console.log('\n--- AI Explanation Output ---');
    console.log(explanation);
    console.log('-----------------------------\n');
    console.log('SUCCESS: AI integration is fully functional!');
  } catch (err) {
    console.error('ERROR testing AI explanation:', err);
    process.exit(1);
  }
}

test();
