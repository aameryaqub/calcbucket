import OpenAI from 'openai';

// Ensure this client is only initialized server-side
const baseURL = process.env.OPENAI_BASE_URL || 'http://127.0.0.1:3001/v1';
const apiKey = process.env.OPENAI_API_KEY || 'freellmapi-4fb724ee9973f6f5c8a1713b06ef1797516395ca360f3b4c';
export const defaultModel = process.env.OPENAI_MODEL || 'auto';

export const openai = new OpenAI({
  baseURL,
  apiKey,
});

export interface ExplainRequest {
  calculatorName: string;
  inputs: Record<string, any> | string;
  result: any;
  steps?: string[] | string;
  formula?: string;
  topic?: string;
}

export async function generateMathExplanation(data: ExplainRequest): Promise<string> {
  const { calculatorName, inputs, result, steps, formula, topic } = data;

  const prompt = `
You are the AI Math & Science Tutor for Calcbucket.com.
A user just computed a problem using the "${calculatorName || 'Scientific Calculator'}".

Computation Details:
- Inputs: ${typeof inputs === 'object' ? JSON.stringify(inputs) : inputs}
${formula ? `- Formula: ${formula}` : ''}
${topic ? `- Topic/Context: ${topic}` : ''}
- Exact Engine Output: ${typeof result === 'object' ? JSON.stringify(result) : result}
${steps ? `- Intermediate Steps: ${Array.isArray(steps) ? steps.join(' -> ') : steps}` : ''}

Instructions:
1. Provide a concise, clear plain-English explanation of this result and what it represents conceptually.
2. Explain why this result makes sense intuitively (use a simple analogy or rule of thumb).
3. Offer 1-2 practical tips, real-world applications, or common pitfalls/units to watch out for.
4. If rendering math symbols, use standard LaTeX enclosed in single dollar signs like $x^2$ or $\\sqrt{x}$.
5. Keep it concise, accessible, and under 250 words. Do not recalculate or contradict the engine output.
`.trim();

  const response = await openai.chat.completions.create({
    model: defaultModel,
    messages: [
      {
        role: 'system',
        content: 'You are an encouraging, expert STEM educator for Calcbucket.com. Your role is to provide crystal-clear intuitive explanations and smart tips for mathematical calculations.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.3,
    max_tokens: 650,
  });

  return response.choices[0]?.message?.content || 'No explanation generated.';
}
