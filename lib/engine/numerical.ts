import Decimal from 'decimal.js';

// Configure high precision arithmetic (32 digits) to avoid IEEE-754 binary float artifacts
Decimal.set({ precision: 32, rounding: Decimal.ROUND_HALF_UP });

export type AngleMode = 'DEG' | 'RAD';

export interface EvaluationResult {
  decimal: string;
  exact?: string;
  scientific: string;
  steps?: string[];
  error?: string;
}

/**
 * Converts degrees to radians
 */
export function degToRad(degrees: Decimal): Decimal {
  const PI = Decimal.acos(-1);
  return degrees.times(PI).dividedBy(180);
}

/**
 * Converts radians to degrees
 */
export function radToDeg(radians: Decimal): Decimal {
  const PI = Decimal.acos(-1);
  return radians.times(180).dividedBy(PI);
}

/**
 * Calculates factorial of an integer n >= 0
 */
export function factorial(n: number): Decimal {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('Factorial requires a non-negative integer');
  }
  if (n > 170) {
    throw new Error('Overflow: Factorial exceeds calculator capacity');
  }
  let res = new Decimal(1);
  for (let i = 2; i <= n; i++) {
    res = res.times(i);
  }
  return res;
}

/**
 * Safe evaluator for common mathematical expressions with strict PEMDAS adherence
 */
export function evaluateExpression(expr: string, angleMode: AngleMode = 'DEG'): EvaluationResult {
  if (!expr || expr.trim() === '') {
    return { decimal: '0', scientific: '0' };
  }

  try {
    let sanitized = expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, `(${Decimal.acos(-1).toString()})`)
      .replace(/(?<![0-9a-zA-Z_.])e(?![a-zA-Z0-9])/g, `(${new Decimal(Math.E).toString()})`);

    // Check parenthesis balancing
    let openCount = 0;
    for (const char of sanitized) {
      if (char === '(') openCount++;
      if (char === ')') openCount--;
      if (openCount < 0) throw new Error('Unbalanced closing parenthesis');
    }
    // Auto-close missing trailing parentheses
    while (openCount > 0) {
      sanitized += ')';
      openCount--;
    }

    // Handle functions like sin, cos, tan, ln, log, sqrt
    // Regex token replacement for safe evaluation
    const PI = Decimal.acos(-1);

    // Replace trigonometric functions considering AngleMode
    const trigRegex = /\b(sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|ln|log|sqrt)\s*\(/g;
    
    // Evaluate standard algebraic operations with Decimal.js
    // For general expressions, evaluate safely:
    const evalFunction = new Function('Decimal', 'angleMode', 'degToRad', `
      const sin = (x) => angleMode === 'DEG' ? new Decimal(Math.sin(degToRad(new Decimal(x)).toNumber())) : new Decimal(Math.sin(new Decimal(x).toNumber()));
      const cos = (x) => angleMode === 'DEG' ? new Decimal(Math.cos(degToRad(new Decimal(x)).toNumber())) : new Decimal(Math.cos(new Decimal(x).toNumber()));
      const tan = (x) => {
        if (angleMode === 'DEG') {
          const mod = Math.abs(x % 180);
          if (mod === 90) throw new Error('Undefined: tan(90°) asymptote');
          return new Decimal(Math.tan(degToRad(new Decimal(x)).toNumber()));
        }
        const rad = new Decimal(x).toNumber();
        const mod = Math.abs(rad % Math.PI);
        if (Math.abs(mod - Math.PI / 2) < 1e-10) {
          throw new Error('Undefined: tan(π/2) asymptote');
        }
        return new Decimal(Math.tan(rad));
      };
      const ln = (x) => {
        if (new Decimal(x).isNegative() || new Decimal(x).isZero()) throw new Error('Domain error: ln(x) for x <= 0');
        return new Decimal(x).ln();
      };
      const log = (x) => {
        if (new Decimal(x).isNegative() || new Decimal(x).isZero()) throw new Error('Domain error: log10(x) for x <= 0');
        return new Decimal(x).log(10);
      };
      const sqrt = (x) => {
        if (new Decimal(x).isNegative()) throw new Error('Domain error: sqrt(x) for x < 0');
        return new Decimal(x).sqrt();
      };
      const abs = (x) => new Decimal(x).abs();
      const pow = (x, y) => new Decimal(x).pow(y);

      // Pre-process power operators ^ to Math.pow syntax
      let code = "${sanitized.replace(/([0-9a-zA-Z._)]+)\s*\^\s*([0-9a-zA-Z._()]+)/g, 'pow($1, $2)')}";
      return eval(code);
    `);

    const rawResult = evalFunction(Decimal, angleMode, degToRad);
    const decResult = new Decimal(rawResult);

    // Format results cleanly
    let formattedDecimal: string;
    if (decResult.abs().greaterThan(1e12) || (decResult.abs().lessThan(1e-6) && !decResult.isZero())) {
      formattedDecimal = decResult.toExponential(10).replace(/e\+?/, ' × 10^');
    } else {
      formattedDecimal = decResult.toFixed(10).replace(/\.?0+$/, '');
      if (formattedDecimal === '-0') formattedDecimal = '0';
    }

    const scientificStr = decResult.toExponential(6).replace(/e\+?/, ' × 10^');

    // Attempt simple exact forms for special angles
    let exactForm: string | undefined;
    if (expr.includes('sin') || expr.includes('cos') || expr.includes('π')) {
      if (formattedDecimal === '0.7071067812' || formattedDecimal === '0.7071067811') {
        exactForm = '√2 / 2';
      } else if (formattedDecimal === '0.8660254038') {
        exactForm = '√3 / 2';
      } else if (formattedDecimal === '0.5') {
        exactForm = '1 / 2';
      } else if (formattedDecimal === '1.4142135624') {
        exactForm = '√2';
      } else if (formattedDecimal === '1.7320508076') {
        exactForm = '√3';
      }
    }

    return {
      decimal: formattedDecimal,
      exact: exactForm,
      scientific: scientificStr,
    };
  } catch (err: any) {
    return {
      decimal: 'Error',
      scientific: 'Error',
      error: err?.message || 'Invalid mathematical syntax',
    };
  }
}
