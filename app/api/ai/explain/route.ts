import { NextResponse } from 'next/server';
import { generateMathExplanation, ExplainRequest } from '@/lib/ai/client';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { calculatorName, inputs, result, steps, formula, topic } = body;

    if (!result && result !== 0) {
      return NextResponse.json(
        { success: false, error: 'Missing calculation result to explain.' },
        { status: 400 }
      );
    }

    const payload: ExplainRequest = {
      calculatorName: calculatorName || 'Calculator',
      inputs: inputs ?? '',
      result,
      steps: steps ?? undefined,
      formula: formula ?? undefined,
      topic: topic ?? undefined,
    };

    const explanation = await generateMathExplanation(payload);

    return NextResponse.json({
      success: true,
      explanation,
      model: process.env.OPENAI_MODEL || 'auto',
    });
  } catch (error: any) {
    console.error('AI Explanation Error:', error);

    const errorMessage =
      error?.message || 'Failed to generate AI explanation. Please check your FreeLLMAPI connection.';

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
