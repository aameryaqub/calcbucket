#!/usr/bin/env node
/**
 * Tier 3 worked examples
 */

import { evaluateExpression } from '../lib/engine/numerical.js';
import { solveOhmsLaw } from '../lib/engine/ohms-law.js';

function evalExpr(expr, angleMode = 'RAD') {
  const result = evaluateExpression(expr, angleMode);
  if (result.error) return `Error: ${result.error}`;
  return result.decimal;
}

function ohmsExample(params) {
  const result = solveOhmsLaw(params);
  return {
    voltage: result.voltage.toFixed(4),
    current: result.current.toFixed(4),
    resistance: result.resistance.toFixed(4),
    power: result.power.toFixed(4),
    formula: result.formulaUsed
  };
}

console.log('=== TIER 3 WORKED EXAMPLES ===\n');

// 21. Ohm's Law (/physics/ohms-law)
console.log('21. OHMS LAW CALCULATOR (/physics/ohms-law)');
const o1 = ohmsExample({solveFor: 'current', v: 12, r: 4});
console.log('    Example 1: V=12V, R=4Ω -> I =', o1.current, 'A, P =', o1.power, 'W');
const o2 = ohmsExample({solveFor: 'voltage', i: 3, r: 5});
console.log('    Example 2: I=3A, R=5Ω -> V =', o2.voltage, 'V, P =', o2.power, 'W');

// 22. Unit Converter (/unit-converter)
console.log('\n22. UNIT CONVERTER (/unit-converter)');
console.log('    Example 1: 100 cm to m =', evalExpr('100/100'), 'm');
console.log('    Example 2: 5 ft to cm =', evalExpr('5*30.48'), 'cm');

// 23. Length Converter (/converters/length)
console.log('\n23. LENGTH CONVERTER (/converters/length)');
console.log('    Example 1: 1 mile to km =', evalExpr('1.609344'));
console.log('    Example 2: 5000 ft to m =', evalExpr('5000*0.3048'));

// 24. Area Converter (/converters/area)
console.log('\n24. AREA CONVERTER (/converters/area)');
console.log('    Example 1: 1 acre to m² =', evalExpr('4046.86'));
console.log('    Example 2: 5000 ft² to m² =', evalExpr('5000*0.092903'));

// 25. Volume Converter (/converters/volume)
console.log('\n25. VOLUME CONVERTER (/converters/volume)');
console.log('    Example 1: 1 US gallon to L =', evalExpr('3.78541'));
console.log('    Example 2: 10 L to gal =', evalExpr('10/3.78541'));

// 26. Mass Converter (/converters/mass)
console.log('\n26. MASS CONVERTER (/converters/mass)');
console.log('    Example 1: 10 lb to kg =', evalExpr('10*0.45359237'));
console.log('    Example 2: 5 kg to lb =', evalExpr('5/0.45359237'));

// 27. Temperature Converter (/converters/temperature)
console.log('\n27. TEMPERATURE CONVERTER (/converters/temperature)');
console.log('    Example 1: 100°F to C =', evalExpr('(100-32)*5/9'));
console.log('    Example 2: 25°C to K =', evalExpr('25+273.15'));

// 28. Speed Converter (/converters/speed)
console.log('\n28. SPEED CONVERTER (/converters/speed)');
console.log('    Example 1: 60 mph to km/h =', evalExpr('60*1.60934'));
console.log('    Example 2: 30 m/s to mph =', evalExpr('30/0.44704'));

// 29. Acceleration Solver (/physics/acceleration)
console.log('\n29. ACCELERATION SOLVER (/physics/acceleration)');
console.log('    Example 1: v=20, u=0, t=4 -> a =', evalExpr('20/4'), 'm/s²');
console.log('    Example 2: u=10, a=2, t=5 -> v =', evalExpr('10+2*5'), 'm/s');

// 30. Force Calculator (/physics/force)
console.log('\n30. FORCE CALCULATOR (/physics/force)');
console.log('    Example 1: m=5kg, a=9.81 -> F =', evalExpr('5*9.81'), 'N');
console.log('    Example 2: F=100N, a=4 -> m =', evalExpr('100/4'), 'kg');

// 31. Energy Calculator (/physics/energy)
console.log('\n31. ENERGY CALCULATOR (/physics/energy)');
console.log('    Example 1: m=2kg, v=10m/s -> KE =', evalExpr('0.5*2*100'), 'J');
console.log('    Example 2: m=5kg, h=10m -> PE =', evalExpr('5*9.81*10'), 'J');

// 32. Density Calculator (/physics/density)
console.log('\n32. DENSITY CALCULATOR (/physics/density)');
console.log('    Example 1: m=500g, V=250cm³ -> ρ =', evalExpr('500/250'), 'g/cm³');
console.log('    Example 2: ρ=2.7g/cm³, V=100cm³ -> m =', evalExpr('2.7*100'), 'g');

// 33. Pressure Calculator (/physics/pressure)
console.log('\n33. PRESSURE CALCULATOR (/physics/pressure)');
console.log('    Example 1: F=100N, A=0.01m² -> P =', evalExpr('100/0.01'), 'Pa');
console.log('    Example 2: P=101325Pa, A=0.5m² -> F =', evalExpr('101325*0.5'), 'N');

// 34. Molarity Calculator (/chemistry/molarity)
console.log('\n34. MOLARITY CALCULATOR (/chemistry/molarity)');
console.log('    Example 1: n=0.5mol, V=0.25L -> M =', evalExpr('0.5/0.25'), 'M');
console.log('    Example 2: M=2M, V=0.5L -> n =', evalExpr('2*0.5'), 'mol');

// 35. Ideal Gas Law (/chemistry/ideal-gas-law)
console.log('\n35. IDEAL GAS LAW CALCULATOR (/chemistry/ideal-gas-law)');
console.log('    Example 1: P=1atm, V=22.4L, n=1mol -> T =', evalExpr('22.4/(0.082057*1)'), 'K');
console.log('    Example 2: n=2mol, T=300K, P=2atm -> V =', evalExpr('2*0.082057*300/2'), 'L');

console.log('\n\n=== TIER 3 DONE ===');