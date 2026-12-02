/**
 * Calcbucket.com - Step-by-Step Solver Engine
 * Generates transparent pedagogical math explanations with KaTeX LaTeX formatting.
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.StepSolver = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class StepSolver {
    constructor(engine) {
      this.engine = engine;
    }

    /**
     * Converts a raw input expression into beautiful LaTeX format
     */
    toLatex(expr) {
      if (!expr) return '';
      let s = expr
        .replace(/×/g, ' \\times ')
        .replace(/\*/g, ' \\times ')
        .replace(/÷/g, ' \\div ')
        .replace(/\//g, ' \\div ')
        .replace(/π/g, ' \\pi ')
        .replace(/PI/g, ' \\pi ')
        .replace(/sqrt\(([^)]+)\)/g, '\\sqrt{$1}')
        .replace(/cbrt\(([^)]+)\)/g, '\\sqrt[3]{$1}')
        .replace(/sin\(([^)]+)\)/g, '\\sin($1)')
        .replace(/cos\(([^)]+)\)/g, '\\cos($1)')
        .replace(/tan\(([^)]+)\)/g, '\\tan($1)')
        .replace(/asin\(([^)]+)\)/g, '\\arcsin($1)')
        .replace(/acos\(([^)]+)\)/g, '\\arccos($1)')
        .replace(/atan\(([^)]+)\)/g, '\\arctan($1)')
        .replace(/ln\(([^)]+)\)/g, '\\ln($1)')
        .replace(/log\(([^)]+)\)/g, '\\log_{10}($1)')
        .replace(/\^([0-9a-zA-Z]+)/g, '^{$1}')
        .replace(/\^(\([^)]+\))/g, '^{$1}');
      return s;
    }

    /**
     * Deconstructs an expression into educational step-by-step phases
     */
    generateSteps(expr, finalResult) {
      const steps = [];
      if (!expr || expr.trim() === '') return steps;

      const angleMode = this.engine ? this.engine.getAngleMode() : 'DEG';

      // Step 1: Initial Expression Formulation
      steps.push({
        title: 'Step 1: Given Expression',
        explanation: 'State the original mathematical problem to solve:',
        latex: this.toLatex(expr)
      });

      // Step 2: Function Identifications & Trigonometry/Logs/Roots
      let intermediateExpr = expr;
      let hasFunctions = false;

      // Check for Trig Functions
      const trigRegex = /(sin|cos|tan|asin|acos|atan)\(([^()]+)\)/g;
      let trigMatch;
      while ((trigMatch = trigRegex.exec(expr)) !== null) {
        hasFunctions = true;
        const fn = trigMatch[1];
        const arg = trigMatch[2];
        try {
          const evaluatedArg = this.engine.evaluate(arg).toNumber();
          const fnRes = this.engine.evalFunction(fn, new Decimal(evaluatedArg));
          const formattedRes = fnRes.toDecimalPlaces(6).toString();

          steps.push({
            title: `Evaluate Function: ${fn}(${arg})`,
            explanation: `Compute ${fn} with argument in ${angleMode} mode:`,
            latex: `\\${fn}(${arg}) = ${formattedRes}`
          });
          intermediateExpr = intermediateExpr.replace(trigMatch[0], formattedRes);
        } catch (e) {
          // Keep going if individual step parse fails
        }
      }

      // Check for Square Root Functions
      const sqrtRegex = /sqrt\(([^()]+)\)/g;
      let sqrtMatch;
      while ((sqrtMatch = sqrtRegex.exec(expr)) !== null) {
        hasFunctions = true;
        const arg = sqrtMatch[1];
        try {
          const evaluatedArg = this.engine.evaluate(arg).toNumber();
          const rootVal = Math.sqrt(evaluatedArg);
          const radical = this.engine.toSimplifiedRadical(evaluatedArg);

          let radicalNote = radical && radical.outside > 1 ? ` (Simplified radical: $${radical.latex}$)` : '';
          steps.push({
            title: `Evaluate Square Root: \\sqrt{${arg}}`,
            explanation: `Calculate square root of ${arg}${radicalNote}:`,
            latex: `\\sqrt{${arg}} = ${rootVal % 1 === 0 ? rootVal : rootVal.toFixed(6)}`
          });
          intermediateExpr = intermediateExpr.replace(sqrtMatch[0], `${rootVal}`);
        } catch (e) {}
      }

      // Check for Exponentiation
      const powRegex = /(\d+(\.\d+)?)\^(\d+(\.\d+)?)/g;
      let powMatch;
      while ((powMatch = powRegex.exec(intermediateExpr)) !== null) {
        hasFunctions = true;
        const base = powMatch[1];
        const exponent = powMatch[3];
        try {
          const powRes = Math.pow(parseFloat(base), parseFloat(exponent));
          steps.push({
            title: `Evaluate Exponent: ${base}^{${exponent}}`,
            explanation: `Raise base ${base} to the power of ${exponent}:`,
            latex: `${base}^{${exponent}} = ${powRes}`
          });
          intermediateExpr = intermediateExpr.replace(powMatch[0], `${powRes}`);
        } catch (e) {}
      }

      // Check for Parentheses resolution
      const parenRegex = /\(([^()]+)\)/;
      let parenMatch;
      while ((parenMatch = parenRegex.exec(intermediateExpr)) !== null) {
        const inner = parenMatch[1];
        // Only evaluate if it contains operators
        if (/[+\-*/^]/.test(inner)) {
          try {
            const innerVal = this.engine.evaluate(inner);
            steps.push({
              title: `Evaluate Inner Parenthesis: (${inner})`,
              explanation: 'Apply order of operations (PEMDAS/BODMAS) inside grouping:',
              latex: `(${this.toLatex(inner)}) = ${innerVal.toString()}`
            });
            intermediateExpr = intermediateExpr.replace(`(${inner})`, innerVal.toString());
          } catch (e) {
            break;
          }
        } else {
          intermediateExpr = intermediateExpr.replace(`(${inner})`, inner);
        }
      }

      // Intermediate Order of Operations Step
      if (steps.length > 1) {
        steps.push({
          title: 'Substitute Evaluated Components',
          explanation: 'Combine the evaluated sub-expressions:',
          latex: this.toLatex(intermediateExpr)
        });
      }

      // Final Step: Final Answer & Formats
      const finalStr = finalResult.toString();
      const fraction = this.engine.toExactFraction(finalStr);

      let finalExplanation = 'Final computed value:';
      let finalLatex = `\\mathbf{Result} = ${finalStr}`;

      if (fraction && fraction.denominator > 1) {
        finalExplanation += ` (Exact rational fraction: ${fraction.text})`;
        finalLatex += ` \\quad \\left( \\text{or } ${fraction.latex} \\right)`;
      }

      steps.push({
        title: 'Final Solution',
        explanation: finalExplanation,
        latex: finalLatex
      });

      return steps;
    }
  }

  return StepSolver;
});
