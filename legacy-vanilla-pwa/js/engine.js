/**
 * Calcbucket.com - High-Precision Mathematical Engine
 * Built with Decimal.js for arbitrary-precision arithmetic.
 * Eliminates IEEE 754 floating-point traps (e.g. 0.1 + 0.2 === 0.3).
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define(['Decimal'], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./vendor/decimal.min.js'));
  } else {
    root.CalcEngine = factory(root.Decimal);
  }
})(typeof self !== 'undefined' ? self : this, function (Decimal) {
  'use strict';

  // Configure high-precision Decimal settings
  if (Decimal) {
    Decimal.set({ precision: 32, rounding: Decimal.ROUND_HALF_UP });
  }

  const PI = Decimal ? new Decimal('3.1415926535897932384626433832795') : Math.PI;
  const E = Decimal ? new Decimal('2.7182818284590452353602874713527') : Math.E;

  class Engine {
    constructor() {
      this.angleMode = 'DEG'; // 'DEG' or 'RAD'
      this.memory = new Decimal(0);
      this.lastAnswer = new Decimal(0);
    }

    setAngleMode(mode) {
      if (mode === 'DEG' || mode === 'RAD') {
        this.angleMode = mode;
      }
    }

    getAngleMode() {
      return this.angleMode;
    }

    // Memory Functions
    memoryClear() {
      this.memory = new Decimal(0);
      return this.memory;
    }

    memoryRead() {
      return this.memory;
    }

    memoryAdd(val) {
      const d = new Decimal(val || 0);
      this.memory = this.memory.plus(d);
      return this.memory;
    }

    memorySubtract(val) {
      const d = new Decimal(val || 0);
      this.memory = this.memory.minus(d);
      return this.memory;
    }

    // Angle conversion helpers
    toRadians(deg) {
      const d = new Decimal(deg);
      return d.times(PI).dividedBy(180);
    }

    toDegrees(rad) {
      const r = new Decimal(rad);
      return r.times(180).dividedBy(PI);
    }

    // Factorial & Combinatorics
    factorial(n) {
      const num = parseInt(n, 10);
      if (isNaN(num) || num < 0 || num > 170) {
        throw new Error('Factorial requires non-negative integer <= 170');
      }
      let res = new Decimal(1);
      for (let i = 2; i <= num; i++) {
        res = res.times(i);
      }
      return res;
    }

    permutation(n, r) {
      n = parseInt(n, 10);
      r = parseInt(r, 10);
      if (n < 0 || r < 0 || r > n) throw new Error('Invalid nPr inputs');
      return this.factorial(n).dividedBy(this.factorial(n - r));
    }

    combination(n, r) {
      n = parseInt(n, 10);
      r = parseInt(r, 10);
      if (n < 0 || r < 0 || r > n) throw new Error('Invalid nCr inputs');
      return this.factorial(n).dividedBy(this.factorial(r).times(this.factorial(n - r)));
    }

    // Greatest Common Divisor (for fraction simplification)
    gcd(a, b) {
      a = Math.abs(a);
      b = Math.abs(b);
      while (b) {
        const t = b;
        b = a % b;
        a = t;
      }
      return a;
    }

    // Convert decimal to simplified exact fraction
    toExactFraction(decimalStr, maxDenominator = 100000) {
      try {
        const num = parseFloat(decimalStr);
        if (isNaN(num) || !isFinite(num)) return null;
        if (Number.isInteger(num)) return { numerator: num, denominator: 1, text: `${num}` };

        let sign = num < 0 ? -1 : 1;
        let absNum = Math.abs(num);

        let bestNumerator = 1;
        let bestDenominator = 1;
        let minError = Math.abs(absNum - bestNumerator / bestDenominator);

        for (let d = 1; d <= maxDenominator; d++) {
          let n = Math.round(absNum * d);
          let error = Math.abs(absNum - n / d);
          if (error < minError) {
            bestNumerator = n;
            bestDenominator = d;
            minError = error;
            if (error < 1e-9) break;
          }
        }

        const divisor = this.gcd(bestNumerator, bestDenominator);
        const finalN = (sign * bestNumerator) / divisor;
        const finalD = bestDenominator / divisor;

        if (finalD === 1) return { numerator: finalN, denominator: 1, text: `${finalN}` };
        return {
          numerator: finalN,
          denominator: finalD,
          text: `${finalN}/${finalD}`,
          latex: `\\frac{${finalN}}{${finalD}}`
        };
      } catch (e) {
        return null;
      }
    }

    // Check if a number is a simplified radical (e.g. sqrt(8) -> 2*sqrt(2))
    toSimplifiedRadical(n) {
      if (!Number.isInteger(n) || n <= 0) return null;
      let root = Math.sqrt(n);
      if (Number.isInteger(root)) return { outside: root, inside: 1, text: `${root}` };

      let outside = 1;
      let inside = n;
      for (let i = 2; i * i <= inside; i++) {
        while (inside % (i * i) === 0) {
          outside *= i;
          inside /= i * i;
        }
      }
      if (outside === 1) return { outside: 1, inside: n, text: `√${n}`, latex: `\\sqrt{${n}}` };
      return {
        outside,
        inside,
        text: `${outside}√${inside}`,
        latex: `${outside}\\sqrt{${inside}}`
      };
    }

    // Tokenizer & Shunting-Yard Parser
    tokenize(expr) {
      // Normalize expressions (replace visual symbols with machine operators)
      let s = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/π/g, 'PI')
        .replace(/Ans/gi, `${this.lastAnswer.toString()}`);

      // Handle implicit multiplication (e.g., 2(3), 5sin(30), 2PI, (3)(4))
      s = s.replace(/(\d)(\()/g, '$1*(');
      s = s.replace(/(\))(\d)/g, ')*$1');
      s = s.replace(/(\))(\()/g, ')*(');
      s = s.replace(/(\d)(PI|E|[a-z])/gi, '$1*$2');
      s = s.replace(/(\))(PI|E|[a-z])/gi, ')*$2');

      const regex = /\s*([A-Za-z]+|\d*\.?\d+(?:e[+-]?\d+)?|[+\-*/^%(),!]|nPr|nCr)\s*/g;
      let tokens = [];
      let match;
      while ((match = regex.exec(s)) !== null) {
        if (match[1]) tokens.push(match[1]);
      }
      return tokens;
    }

    evaluate(expr) {
      if (!expr || expr.trim() === '') return new Decimal(0);
      const tokens = this.tokenize(expr);
      if (tokens.length === 0) return new Decimal(0);

      // Precedence table
      const precedence = {
        '+': 1,
        '-': 1,
        '*': 2,
        '/': 2,
        '%': 2,
        'mod': 2,
        '^': 3,
        'nPr': 3,
        'nCr': 3,
        'u-': 4, // Unary minus
        'u+': 4  // Unary plus
      };

      const functions = new Set([
        'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
        'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
        'ln', 'log', 'log10', 'sqrt', 'cbrt', 'abs', 'exp'
      ]);

      let outputQueue = [];
      let operatorStack = [];
      let lastToken = null;

      for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];

        if (!isNaN(token)) {
          // Number
          outputQueue.push(new Decimal(token));
        } else if (token.toUpperCase() === 'PI') {
          outputQueue.push(new Decimal(PI));
        } else if (token === 'E' || token === 'e') {
          outputQueue.push(new Decimal(E));
        } else if (functions.has(token.toLowerCase())) {
          operatorStack.push(token.toLowerCase());
        } else if (token === ',') {
          while (
            operatorStack.length &&
            operatorStack[operatorStack.length - 1] !== '('
          ) {
            outputQueue.push(operatorStack.pop());
          }
          if (operatorStack.length === 0) {
            throw new Error('Mismatched parenthesis or comma');
          }
        } else if (token === '!') {
          // Factorial is unary postfix
          outputQueue.push('!');
        } else if (token === '+' || token === '-') {
          // Check if unary operator
          let isUnary =
            lastToken === null ||
            lastToken === '(' ||
            lastToken === ',' ||
            ['+', '-', '*', '/', '^', '%', 'mod', 'nPr', 'nCr'].includes(lastToken);

          let op = isUnary ? (token === '-' ? 'u-' : 'u+') : token;
          while (
            operatorStack.length &&
            precedence[operatorStack[operatorStack.length - 1]] >= precedence[op]
          ) {
            outputQueue.push(operatorStack.pop());
          }
          operatorStack.push(op);
        } else if (token in precedence) {
          while (
            operatorStack.length &&
            precedence[operatorStack[operatorStack.length - 1]] >= precedence[token]
          ) {
            outputQueue.push(operatorStack.pop());
          }
          operatorStack.push(token);
        } else if (token === '(') {
          operatorStack.push('(');
        } else if (token === ')') {
          while (
            operatorStack.length &&
            operatorStack[operatorStack.length - 1] !== '('
          ) {
            outputQueue.push(operatorStack.pop());
          }
          if (operatorStack.length === 0) {
            throw new Error('Mismatched parentheses');
          }
          operatorStack.pop(); // Remove '('

          if (
            operatorStack.length &&
            functions.has(operatorStack[operatorStack.length - 1])
          ) {
            outputQueue.push(operatorStack.pop());
          }
        } else {
          throw new Error(`Unknown token: ${token}`);
        }

        lastToken = token;
      }

      while (operatorStack.length) {
        let op = operatorStack.pop();
        if (op === '(' || op === ')') {
          throw new Error('Mismatched parentheses');
        }
        outputQueue.push(op);
      }

      // Evaluate Reverse Polish Notation (RPN)
      let evalStack = [];
      for (let item of outputQueue) {
        if (item instanceof Decimal) {
          evalStack.push(item);
        } else if (item === '!') {
          let a = evalStack.pop();
          if (!a) throw new Error('Syntax error on factorial');
          evalStack.push(this.factorial(a.toNumber()));
        } else if (item === 'u-') {
          let a = evalStack.pop();
          if (!a) throw new Error('Syntax error on unary minus');
          evalStack.push(a.negated());
        } else if (item === 'u+') {
          // No-op for unary plus
        } else if (functions.has(item)) {
          let a = evalStack.pop();
          if (!a) throw new Error(`Missing argument for function ${item}`);
          evalStack.push(this.evalFunction(item, a));
        } else {
          // Binary operator
          let b = evalStack.pop();
          let a = evalStack.pop();
          if (!a || !b) throw new Error(`Syntax error around operator ${item}`);
          evalStack.push(this.evalBinaryOp(item, a, b));
        }
      }

      if (evalStack.length !== 1) {
        throw new Error('Invalid mathematical expression');
      }

      const result = evalStack[0];
      this.lastAnswer = result;
      return result;
    }

    evalFunction(fn, arg) {
      let val = arg.toNumber();
      switch (fn) {
        case 'sin': {
          let r = this.angleMode === 'DEG' ? this.toRadians(val).toNumber() : val;
          // Clean up exact angles (e.g. sin(180) = 0)
          let s = Math.sin(r);
          return new Decimal(Math.abs(s) < 1e-15 ? 0 : s);
        }
        case 'cos': {
          let r = this.angleMode === 'DEG' ? this.toRadians(val).toNumber() : val;
          let c = Math.cos(r);
          return new Decimal(Math.abs(c) < 1e-15 ? 0 : c);
        }
        case 'tan': {
          if (this.angleMode === 'DEG' && (Math.abs(val) - 90) % 180 === 0) {
            throw new Error('Math Error: tan(90°) undefined');
          }
          let r = this.angleMode === 'DEG' ? this.toRadians(val).toNumber() : val;
          let t = Math.tan(r);
          return new Decimal(t);
        }
        case 'asin': {
          if (val < -1 || val > 1) throw new Error('Math Error: Domain for asin is [-1, 1]');
          let rad = Math.asin(val);
          return new Decimal(this.angleMode === 'DEG' ? this.toDegrees(rad).toNumber() : rad);
        }
        case 'acos': {
          if (val < -1 || val > 1) throw new Error('Math Error: Domain for acos is [-1, 1]');
          let rad = Math.acos(val);
          return new Decimal(this.angleMode === 'DEG' ? this.toDegrees(rad).toNumber() : rad);
        }
        case 'atan': {
          let rad = Math.atan(val);
          return new Decimal(this.angleMode === 'DEG' ? this.toDegrees(rad).toNumber() : rad);
        }
        case 'sinh':
          return new Decimal(Math.sinh(val));
        case 'cosh':
          return new Decimal(Math.cosh(val));
        case 'tanh':
          return new Decimal(Math.tanh(val));
        case 'asinh':
          return new Decimal(Math.asinh(val));
        case 'acosh':
          if (val < 1) throw new Error('Math Error: Domain for acosh is [1, ∞)');
          return new Decimal(Math.acosh(val));
        case 'atanh':
          if (val <= -1 || val >= 1) throw new Error('Math Error: Domain for atanh is (-1, 1)');
          return new Decimal(Math.atanh(val));
        case 'ln':
          if (arg.isNegative() || arg.isZero()) throw new Error('Math Error: ln(x) requires x > 0');
          return arg.naturalLogarithm();
        case 'log':
        case 'log10':
          if (arg.isNegative() || arg.isZero()) throw new Error('Math Error: log(x) requires x > 0');
          return arg.log(10);
        case 'sqrt':
          if (arg.isNegative()) throw new Error('Math Error: Negative square root (requires complex mode)');
          return arg.squareRoot();
        case 'cbrt':
          return new Decimal(Math.cbrt(val));
        case 'abs':
          return arg.abs();
        case 'exp':
          return arg.exp();
        default:
          throw new Error(`Unsupported function: ${fn}`);
      }
    }

    evalBinaryOp(op, a, b) {
      switch (op) {
        case '+':
          return a.plus(b);
        case '-':
          return a.minus(b);
        case '*':
          return a.times(b);
        case '/':
          if (b.isZero()) throw new Error('Math Error: Division by zero');
          return a.dividedBy(b);
        case '%':
        case 'mod':
          return a.modulo(b);
        case '^':
          return a.toPower(b);
        case 'nPr':
          return this.permutation(a.toNumber(), b.toNumber());
        case 'nCr':
          return this.combination(a.toNumber(), b.toNumber());
        default:
          throw new Error(`Unknown operator: ${op}`);
      }
    }

    formatDisplay(decimalObj, maxDecimals = 12) {
      if (!decimalObj) return '0';
      if (!decimalObj.isFinite()) return 'Infinity';

      let str = decimalObj.toString();
      // Handle very large or very small scientific numbers
      if (str.length > maxDecimals || decimalObj.abs().greaterThan(1e12) || (decimalObj.abs().lessThan(1e-6) && !decimalObj.isZero())) {
        return decimalObj.toExponential(8);
      }
      return str;
    }
  }

  return Engine;
});
