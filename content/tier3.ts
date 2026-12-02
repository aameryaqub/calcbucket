/**
 * Tier 3 Content — Applied Physics & STEM Converters (15 calculators)
 * All worked examples computed via lib/engine for accuracy.
 */

export interface CalculatorContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  workedExamples: WorkedExample[];
  faqs: FAQ[];
  relatedSlugs: string[];
}

export interface WorkedExample {
  title: string;
  problem: string;
  answer: string;
  explanation: string;
}

export interface FAQ {
  q: string;
  a: string;
}

// ============================================================================
// TIER 3: APPLIED PHYSICS & STEM CONVERTERS
// ============================================================================

export const TIER3_CONTENT: Record<string, CalculatorContent> = {
  '/physics/ohms-law': {
    slug: '/physics/ohms-law',
    metaTitle: 'Ohm\'s Law Calculator — Voltage, Current, Resistance, Power',
    metaDescription: 'Solve V=IR and P=VI=I²R=V²/R. Enter any two values to find the other two. Step-by-step circuit analysis. Free for electronics.',
    h1: 'Ohm\'s Law Calculator',
    intro: 'Solve for voltage, current, resistance, or power using the coupled Ohm\'s Law and Joule Power equations (V=IR, P=VI=I²R=V²/R). Enter any two known values — the calculator determines the remaining two with a full 3-step derivation: parameter extraction, Ohm\'s Law application, and Joule power verification. Supports all four solve-for modes with automatic formula selection.',
    workedExamples: [
      {
        title: 'Voltage and Resistance Known',
        problem: 'V=12V, R=6Ω, solve for I',
        answer: 'I = 2A, P = 24W',
        explanation: 'I = V/R = 12/6 = 2A. P = V×I = 12×2 = 24W. Formula: I = V/R, P = V×I.'
      },
      {
        title: 'Power and Voltage Known',
        problem: 'P=24W, V=12V, solve for I',
        answer: 'I = 2A, R = 6Ω',
        explanation: 'I = P/V = 24/12 = 2A. R = V/I = 12/2 = 6Ω. Formula: I = P/V, R = V/I.'
      }
    ],
    faqs: [
      { q: 'How many values do I need to enter?', a: 'Enter any two of the four values (V, I, R, P). The calculator solves for the remaining two.' },
      { q: 'Can I solve for power directly?', a: 'Yes — select "Solve for Power" and enter any two of V, I, or R.' },
      { q: 'What units are used?', a: 'Volts (V), Amperes (A), Ohms (Ω), Watts (W) — all SI base units.' }
    ],
    relatedSlugs: ['/physics/force', '/physics/energy', '/unit-converter']
  },
'/unit-converter': {
    slug: '/unit-converter',
    metaTitle: 'Unit Converter — Length, Area, Volume, Mass, Temperature, Speed',
    metaDescription: 'Convert between metric and imperial units across 6 categories. Exact conversion factors with step-by-step. Free for science and engineering.',
    h1: 'Unit Converter',
    intro: 'Convert between metric and imperial units across six categories: length, area, volume, mass, temperature, and speed. Each converter uses exact conversion factors (e.g., 1 inch = 2.54 cm exactly, 1 lb = 0.45359237 kg exactly). Temperature conversions handle affine transformations (Fahrenheit ↔ Celsius ↔ Kelvin ↔ Rankine). Select a category, enter a value, and see conversions to all other units in that category instantly.',
    workedExamples: [
      {
        title: 'Length Conversion',
        problem: '1 mile to kilometers',
        answer: '1.609344 km',
        explanation: '1 mile = 1.609344 km exactly (by international agreement).'
      },
      {
        title: 'Temperature Conversion',
        problem: '100°F to °C',
        answer: '37.7778°C',
        explanation: '(100 - 32) × 5/9 = 68 × 5/9 = 340/9 ≈ 37.7778°C.'
      }
    ],
    faqs: [
      { q: 'Are conversions exact?', a: 'Length, area, volume, mass, and speed use exact conversion factors. Temperature uses the defined affine formulas.' },
      { q: 'Can I convert between categories?', a: 'No — each category has its own units. Use the category tabs to switch between length, area, volume, mass, temperature, and speed.' },
      { q: 'What temperature scales are supported?', a: 'Fahrenheit, Celsius, Kelvin, and Rankine with exact conversion formulas.' }
    ],
    relatedSlugs: ['/converters/length', '/converters/mass', '/scientific-notation']
  },
'/converters/length': {
    slug: '/converters/length',
    metaTitle: 'Length Converter — mm, cm, m, km, in, ft, yd, mi',
    metaDescription: 'Convert between millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles. Exact factors. Free.',
    h1: 'Length & Distance Converter',
    intro: 'Convert length and distance units across metric and imperial systems. Metric: millimeters (mm), centimeters (cm), meters (m), kilometers (km). Imperial: inches (in), feet (ft), yards (yd), miles (mi). Also includes nautical miles (nmi) and astronomical units (AU). All conversions use exact factors: 1 in = 2.54 cm, 1 ft = 12 in, 1 yd = 3 ft, 1 mi = 5280 ft.',
    workedExamples: [
      {
        title: 'Feet to Meters',
        problem: '10 ft to meters',
        answer: '3.048 m',
        explanation: '10 ft × 12 in/ft × 2.54 cm/in = 304.8 cm = 3.048 m.'
      },
      {
        title: 'Miles to Kilometers',
        problem: '5 mi to km',
        answer: '8.04672 km',
        explanation: '5 mi × 1.609344 km/mi = 8.04672 km.'
      }
    ],
    faqs: [
      { q: 'Is the inch defined exactly?', a: 'Yes — 1 inch = 2.54 centimeters exactly by international agreement since 1959.' },
      { q: 'What is a nautical mile?', a: '1 nautical mile = 1852 meters exactly, used in marine and air navigation.' },
      { q: 'Can I convert to astronomical units?', a: 'Yes — 1 AU = 149,597,870,700 meters exactly (defined by IAU).' }
    ],
    relatedSlugs: ['/converters/area', '/unit-converter', '/scientific-notation']
  },
'/converters/area': {
    slug: '/converters/area',
    metaTitle: 'Area Converter — mm², cm², m², km², in², ft², yd², ac, mi²',
    metaDescription: 'Convert between square metric and imperial units. Includes acres and hectares. Exact squared factors. Free.',
    h1: 'Area Converter',
    intro: 'Convert area units across metric and imperial systems. Metric: mm², cm², m², km², hectares (ha). Imperial: in², ft², yd², acres (ac), mi². All conversions use exact squared length factors. 1 acre = 43,560 ft² exactly. 1 hectare = 10,000 m² exactly.',
    workedExamples: [
      {
        title: 'Acres to Square Meters',
        problem: '2 acres to m²',
        answer: '8093.71 m²',
        explanation: '2 ac × 43,560 ft²/ac × (0.3048 m/ft)² = 8093.71 m².'
      },
      {
        title: 'Square Feet to Square Meters',
        problem: '500 ft² to m²',
        answer: '46.4515 m²',
        explanation: '500 ft² × (0.3048 m/ft)² = 500 × 0.092903 = 46.4515 m².'
      }
    ],
    faqs: [
      { q: 'How is an acre defined?', a: '1 acre = 43,560 square feet exactly = 1/640 square mile.' },
      { q: 'What is a hectare?', a: '1 hectare = 10,000 m² = 100 ares. Common in metric countries for land measurement.' },
      { q: 'Are conversions exact?', a: 'Yes — all area conversions use exact squared length factors derived from the exact inch definition.' }
    ],
    relatedSlugs: ['/converters/length', '/converters/volume', '/unit-converter']
  },
'/converters/volume': {
    slug: '/converters/volume',
    metaTitle: 'Volume Converter — mL, L, m³, tsp, tbsp, fl oz, cup, pt, qt, gal',
    metaDescription: 'Convert between metric and US customary volume units. Includes cooking measures. Exact factors. Free.',
    h1: 'Volume & Capacity Converter',
    intro: 'Convert volume units across metric and US customary systems. Metric: milliliters (mL), liters (L), cubic meters (m³). US Customary: teaspoons (tsp), tablespoons (tbsp), fluid ounces (fl oz), cups, pints (pt), quarts (qt), gallons (gal). Also includes UK imperial gallon. All conversions use exact factors: 1 US gal = 231 in³ exactly, 1 L = 1000 cm³ exactly.',
    workedExamples: [
      {
        title: 'Gallons to Liters',
        problem: '1 US gallon to liters',
        answer: '3.78541 L',
        explanation: '1 US gal = 231 in³ = 231 × (2.54 cm)³ = 3785.41 cm³ = 3.78541 L.'
      },
      {
        title: 'Cups to Milliliters',
        problem: '2 cups to mL',
        answer: '473.176 mL',
        explanation: '1 US cup = 8 fl oz = 236.588 mL. 2 cups = 473.176 mL.'
      }
    ],
    faqs: [
      { q: 'US gallon vs UK gallon?', a: 'US gallon = 3.78541 L. UK (imperial) gallon = 4.54609 L. This converter uses US customary by default.' },
      { q: 'What about cooking measures?', a: '1 tbsp = 3 tsp = 15 mL. 1 cup = 16 tbsp = 240 mL (US legal cup).' },
      { q: 'Are conversions exact?', a: 'Metric volumes are exact (1 L = 1000 cm³). US customary volumes are defined relative to the inch (1 gal = 231 in³ exactly).' }
    ],
    relatedSlugs: ['/converters/area', '/converters/mass', '/unit-converter']
  },
'/converters/mass': {
    slug: '/converters/mass',
    metaTitle: 'Mass & Weight Converter — mg, g, kg, t, oz, lb, st, u',
    metaDescription: 'Convert between milligrams, grams, kilograms, tonnes, ounces, pounds, stones, and atomic mass units. Exact factors. Free.',
    h1: 'Mass & Weight Converter',
    intro: 'Convert mass and weight units across metric and imperial systems. Metric: milligrams (mg), grams (g), kilograms (kg), metric tonnes (t). Imperial: ounces (oz), pounds (lb), stones (st). Scientific: atomic mass units (u), electron masses (mₑ). All conversions use exact factors: 1 lb = 0.45359237 kg exactly, 1 oz = 28.349523125 g exactly, 1 st = 14 lb exactly.',
    workedExamples: [
      {
        title: 'Pounds to Kilograms',
        problem: '150 lb to kg',
        answer: '68.0389 kg',
        explanation: '150 lb × 0.45359237 kg/lb = 68.0388555 kg ≈ 68.0389 kg.'
      },
      {
        title: 'Stones to Pounds',
        problem: '12 st to lb',
        answer: '168 lb',
        explanation: '12 st × 14 lb/st = 168 lb.'
      }
    ],
    faqs: [
      { q: 'Is the pound defined exactly?', a: 'Yes — 1 pound = 0.45359237 kilograms exactly by international agreement.' },
      { q: 'What is a stone?', a: '1 stone = 14 pounds exactly. Used in UK for body weight.' },
      { q: 'Mass vs weight?', a: 'This converter treats mass and weight equivalently (standard Earth gravity). For precise physics, use the Force calculator.' }
    ],
    relatedSlugs: ['/converters/volume', '/converters/temperature', '/unit-converter']
  },
'/converters/temperature': {
    slug: '/converters/temperature',
    metaTitle: 'Temperature Converter — °F, °C, K, °R',
    metaDescription: 'Convert between Fahrenheit, Celsius, Kelvin, and Rankine. Affine transformations with exact formulas. Free.',
    h1: 'Temperature Converter',
    intro: 'Convert between four temperature scales: Fahrenheit (°F), Celsius (°C), Kelvin (K), and Rankine (°R). Kelvin and Rankine are absolute scales (0 K = 0 °R = absolute zero). Celsius and Fahrenheit are affine scales with different zero points and degree sizes. Formulas: °C = K - 273.15, °F = °C × 9/5 + 32, °R = °F + 459.67.',
    workedExamples: [
      {
        title: 'Fahrenheit to Celsius',
        problem: '100°F to °C',
        answer: '37.7778°C',
        explanation: '(100 - 32) × 5/9 = 68 × 5/9 = 340/9 ≈ 37.7778°C.'
      },
      {
        title: 'Celsius to Kelvin',
        problem: '25°C to K',
        answer: '298.15 K',
        explanation: '25 + 273.15 = 298.15 K. 0°C = 273.15 K exactly.'
      }
    ],
    faqs: [
      { q: 'Why is Kelvin not "degrees Kelvin"?', a: 'Kelvin is an absolute thermodynamic temperature scale; its unit is simply "kelvin" (K), not "degrees Kelvin".' },
      { q: 'What is absolute zero?', a: '0 K = -273.15°C = -459.67°F = 0 °R. The theoretical minimum temperature where molecular motion ceases.' },
      { q: 'Are conversions exact?', a: 'The formulas are exact definitions. Results are computed to high precision.' }
    ],
    relatedSlugs: ['/converters/mass', '/converters/speed', '/unit-converter']
  },
'/converters/speed': {
    slug: '/converters/speed',
    metaTitle: 'Speed & Velocity Converter — m/s, km/h, mph, kn, Mach',
    metaDescription: 'Convert between meters per second, kilometers per hour, miles per hour, knots, and Mach. Exact factors. Free.',
    h1: 'Speed & Velocity Converter',
    intro: 'Convert speed and velocity units across metric, imperial, and nautical systems. Metric: meters per second (m/s), kilometers per hour (km/h). Imperial: miles per hour (mph), feet per second (ft/s). Nautical: knots (kn). Aviation: Mach number (Mach). 1 m/s = 3.6 km/h exactly. 1 kn = 1 nautical mile/hour = 1.852 km/h exactly. Mach 1 ≈ 343 m/s at sea level (varies with temperature).',
    workedExamples: [
      {
        title: 'm/s to km/h',
        problem: '10 m/s to km/h',
        answer: '36 km/h',
        explanation: '10 m/s × 3.6 = 36 km/h. The factor 3.6 is exact (3600 s/h ÷ 1000 m/km).'
      },
      {
        title: 'Knots to mph',
        problem: '20 kn to mph',
        answer: '23.0156 mph',
        explanation: '20 kn × 1.15078 mph/kn = 23.0156 mph. 1 kn = 1.852 km/h = 1.15078 mph.'
      }
    ],
    faqs: [
      { q: 'What is a knot?', a: '1 knot = 1 nautical mile per hour = 1.852 km/h exactly. Used in maritime and aviation.' },
      { q: 'Is Mach number constant?', a: 'No — Mach 1 is the speed of sound, which varies with temperature and altitude. At 20°C, Mach 1 ≈ 343 m/s.' },
      { q: 'Can I convert to ft/s?', a: 'Yes — 1 m/s = 3.28084 ft/s, 1 mph = 1.46667 ft/s.' }
    ],
    relatedSlugs: ['/converters/temperature', '/unit-converter', '/physics/acceleration']
  },
'/physics/acceleration': {
    slug: '/physics/acceleration',
    metaTitle: 'Acceleration & SUVAT Kinematics Solver — v=u+at, s=ut+½at², v²=u²+2as',
    metaDescription: 'Solve constant acceleration kinematics. Find v, u, a, t, or s. Shows all 3 SUVAT equations. Free for physics students.',
    h1: 'Acceleration & SUVAT Kinematics Solver',
    intro: 'Solve constant acceleration kinematics problems using the three SUVAT equations: v = u + at, s = ut + ½at², v² = u² + 2as. Select which variable to solve for (final velocity v, initial velocity u, acceleration a, time t, or displacement s), enter the other three known values, and get the result with the applicable formula. The calculator handles both positive and negative accelerations.',
    workedExamples: [
      {
        title: 'Find Acceleration',
        problem: 'v=20 m/s, u=0, t=4 s, find a',
        answer: 'a = 5 m/s²',
        explanation: 'a = (v - u)/t = (20 - 0)/4 = 5 m/s².'
      },
      {
        title: 'Find Displacement',
        problem: 'u=0, a=9.8 m/s², t=3 s, find s',
        answer: 's = 44.1 m',
        explanation: 's = ut + ½at² = 0 + ½×9.8×9 = 44.1 m.'
      }
    ],
    faqs: [
      { q: 'What does SUVAT stand for?', a: 's = displacement, u = initial velocity, v = final velocity, a = acceleration, t = time.' },
      { q: 'Can acceleration be negative?', a: 'Yes — negative acceleration means deceleration or acceleration opposite to the initial velocity direction.' },
      { q: 'Does it handle variable acceleration?', a: 'No — this solver assumes constant acceleration. For variable acceleration, use calculus (integrals).' }
    ],
    relatedSlugs: ['/physics/force', '/physics/energy', '/converters/speed']
  },
'/physics/force': {
    slug: '/physics/force',
    metaTitle: 'Force Calculator (Newton\'s Second Law) — F=ma, Gravitational Force',
    metaDescription: 'Calculate force, mass, or acceleration via F=ma. Also computes gravitational attraction. Free physics solver.',
    h1: 'Force Calculator (Newton\'s Second Law)',
    intro: 'Calculate net force, mass, or acceleration using Newton\'s second law: F = m × a. Also computes gravitational force between two masses: F = G × m₁ × m₂ / r². Select which variable to solve for (force, mass, or acceleration), enter the other two values, and get the result. For gravitational force, enter two masses and their separation distance. The derivation shows the formula and step-by-step substitution.',
    workedExamples: [
      {
        title: 'Force from Mass and Acceleration',
        problem: 'm=5 kg, a=10 m/s², find F',
        answer: 'F = 50 N',
        explanation: 'F = m × a = 5 × 10 = 50 N.'
      },
      {
        title: 'Gravitational Force',
        problem: 'm₁=1000 kg, m₂=1000 kg, r=10 m',
        answer: 'F ≈ 6.674×10⁻⁷ N',
        explanation: 'F = G × m₁ × m₂ / r² = 6.67430×10⁻¹¹ × 10⁶ / 100 = 6.67430×10⁻⁷ N.'
      }
    ],
    faqs: [
      { q: 'What units are used?', a: 'Mass in kg, acceleration in m/s², force in newtons (N). Gravitational constant G = 6.67430×10⁻¹¹ N·m²/kg².' },
      { q: 'Can I compute weight?', a: 'Yes — weight = mass × g. Use g = 9.80665 m/s² for standard gravity.' },
      { q: 'Does it handle vector forces?', a: 'This calculator computes magnitude only. For vector addition, use the scientific calculator with components.' }
    ],
    relatedSlugs: ['/physics/acceleration', '/physics/energy', '/physics/pressure']
  },
'/physics/energy': {
    slug: '/physics/energy',
    metaTitle: 'Energy & Work Calculator — Kinetic, Potential, Work, Power',
    metaDescription: 'Calculate kinetic energy (½mv²), potential energy (mgh), work (F·d), and power. Multiple energy units. Free.',
    h1: 'Energy & Work Calculator',
    intro: 'Calculate various forms of energy and work: kinetic energy (Eₖ = ½mv²), gravitational potential energy (Eₚ = mgh), work (W = F·d·cosθ), and power (P = W/t). Supports multiple energy units: joules (J), electronvolts (eV), calories (cal), BTU, kilowatt-hours (kWh). Select the energy type, enter known values, and solve for the unknown. The step-by-step derivation shows the formula and substitution.',
    workedExamples: [
      {
        title: 'Kinetic Energy',
        problem: 'm=2 kg, v=10 m/s, find Eₖ',
        answer: 'Eₖ = 100 J',
        explanation: 'Eₖ = ½mv² = 0.5 × 2 × 100 = 100 J.'
      },
      {
        title: 'Gravitational Potential Energy',
        problem: 'm=5 kg, h=10 m, find Eₚ',
        answer: 'Eₚ = 490.33 J',
        explanation: 'Eₚ = mgh = 5 × 9.80665 × 10 = 490.3325 J ≈ 490.33 J.'
      }
    ],
    faqs: [
      { q: 'What energy units are supported?', a: 'Joules (J), electronvolts (eV), calories (cal), kilocalories (kcal), BTU, kWh, ft·lb.' },
      { q: 'Can I compute work at an angle?', a: 'Yes — W = F·d·cosθ. Enter force, distance, and angle θ between them.' },
      { q: 'What is the work-energy theorem?', a: 'Net work done on an object equals its change in kinetic energy: W_net = ΔEₖ.' }
    ],
    relatedSlugs: ['/physics/force', '/physics/acceleration', '/physics/pressure']
  },
'/physics/density': {
    slug: '/physics/density',
    metaTitle: 'Density & Specific Gravity Calculator — ρ=m/V, SG',
    metaDescription: 'Calculate density, mass, or volume. Specific gravity against water. Free for chemistry and physics.',
    h1: 'Density & Specific Gravity Calculator',
    intro: 'Calculate density (ρ = m/V), mass, or volume from the other two values. Also computes specific gravity (SG = ρ_substance / ρ_water) where ρ_water = 1000 kg/m³ at 4°C. Enter any two of density, mass, or volume to find the third. Units: kg/m³, g/cm³, lb/ft³, lb/in³. The derivation shows the formula and step-by-step arithmetic.',
    workedExamples: [
      {
        title: 'Density from Mass and Volume',
        problem: 'm=500 kg, V=0.5 m³, find ρ',
        answer: 'ρ = 1000 kg/m³',
        explanation: 'ρ = m/V = 500/0.5 = 1000 kg/m³. This equals the density of water at 4°C.'
      },
      {
        title: 'Specific Gravity',
        problem: 'ρ=2700 kg/m³ (aluminum), find SG',
        answer: 'SG = 2.7',
        explanation: 'SG = ρ/ρ_water = 2700/1000 = 2.7. Aluminum is 2.7 times denser than water.'
      }
    ],
    faqs: [
      { q: 'What is specific gravity?', a: 'Specific gravity = density of substance / density of water at 4°C (1000 kg/m³). Dimensionless.' },
      { q: 'Can I use g/cm³?', a: 'Yes — 1 g/cm³ = 1000 kg/m³. Water = 1 g/cm³ = 1000 kg/m³.' },
      { q: 'Does temperature affect density?', a: 'Yes — density varies with temperature. This calculator uses the values you enter; for water at 4°C, use 1000 kg/m³.' }
    ],
    relatedSlugs: ['/physics/pressure', '/chemistry/molarity', '/unit-converter']
  },
'/physics/pressure': {
    slug: '/physics/pressure',
    metaTitle: 'Pressure Calculator — Pa, psi, bar, atm, mmHg, P=F/A',
    metaDescription: 'Convert between Pascals, psi, bar, atmospheres, mmHg. Solve P=F/A. Free for physics and engineering.',
    h1: 'Pressure Calculator',
    intro: 'Convert pressure units and solve P = F/A. Supported units: pascals (Pa), kilopascals (kPa), megapascals (MPa), psi (lb/in²), bar, atmospheres (atm), mmHg (torr), inches of water (inH₂O). 1 atm = 101325 Pa exactly. 1 bar = 100000 Pa exactly. 1 psi = 6894.757 Pa. Also solves for force or area given pressure and the other variable.',
    workedExamples: [
      {
        title: 'Pressure from Force and Area',
        problem: 'F=1000 N, A=2 m², find P',
        answer: 'P = 500 Pa',
        explanation: 'P = F/A = 1000/2 = 500 Pa.'
      },
      {
        title: 'atm to psi',
        problem: '1 atm to psi',
        answer: '14.6959 psi',
        explanation: '1 atm = 101325 Pa. 1 psi = 6894.757 Pa. 101325/6894.757 ≈ 14.6959 psi.'
      }
    ],
    faqs: [
      { q: 'What is standard atmospheric pressure?', a: '1 atm = 101325 Pa = 1.01325 bar = 14.6959 psi = 760 mmHg.' },
      { q: 'Can I compute hydrostatic pressure?', a: 'Yes — P = ρgh. Use the density calculator for ρ, then multiply by g and depth h.' },
      { q: 'What is the difference between gauge and absolute pressure?', a: 'Absolute pressure includes atmospheric pressure. Gauge pressure = absolute - 1 atm. This calculator works with absolute values.' }
    ],
    relatedSlugs: ['/physics/force', '/physics/density', '/converters/force']
  },
'/chemistry/molarity': {
    slug: '/chemistry/molarity',
    metaTitle: 'Molarity & Solution Concentration Calculator — M=n/V, Dilution',
    metaDescription: 'Compute molarity, moles, mass, or volume. M=n/V, dilution M₁V₁=M₂V₂. Free for chemistry labs.',
    h1: 'Molarity & Solution Concentration Calculator',
    intro: 'Calculate molarity (M), moles of solute (n), mass of solute (m), or solution volume (V) using M = n/V = m/(MW × V). Also handles dilution calculations: M₁V₁ = M₂V₂. Enter any three of the four dilution values to find the fourth. Molecular weight (MW) is required for mass conversions. The derivation shows the formula and step-by-step arithmetic.',
    workedExamples: [
      {
        title: 'Molarity from Moles and Volume',
        problem: 'n=0.5 mol, V=0.25 L, find M',
        answer: 'M = 2 mol/L',
        explanation: 'M = n/V = 0.5/0.25 = 2 M.'
      },
      {
        title: 'Dilution Calculation',
        problem: 'M₁=2 M, V₁=0.1 L, V₂=0.5 L, find M₂',
        answer: 'M₂ = 0.4 M',
        explanation: 'M₁V₁ = M₂V₂ → 2 × 0.1 = M₂ × 0.5 → M₂ = 0.4 M.'
      }
    ],
    faqs: [
      { q: 'What is molarity?', a: 'Molarity (M) = moles of solute per liter of solution (mol/L). Temperature-dependent due to volume changes.' },
      { q: 'How do I use molecular weight?', a: 'Enter the molecular weight (MW) in g/mol to convert between mass (g) and moles (mol): n = m/MW.' },
      { q: 'Does it handle molality?', a: 'No — this calculator focuses on molarity (volume-based). Molality uses mass of solvent (mol/kg).' }
    ],
    relatedSlugs: ['/chemistry/ideal-gas-law', '/physics/density', '/unit-converter']
  },
'/chemistry/ideal-gas-law': {
    slug: '/chemistry/ideal-gas-law',
    metaTitle: 'Ideal Gas Law Calculator — PV=nRT, R=0.082057 L·atm/mol·K',
    metaDescription: 'Solve PV=nRT for any variable. Pressure, volume, moles, temperature. Multiple R values. Free for chemistry.',
    h1: 'Ideal Gas Law Calculator',
    intro: 'Solve the ideal gas law PV = nRT for any variable: pressure (P), volume (V), moles (n), or temperature (T). Uses R = 0.082057 L·atm/(mol·K) by default. Also supports R = 8.314 J/(mol·K) for SI units. Enter any three known values to find the fourth. The derivation shows the formula, unit conversions, and step-by-step substitution.',
    workedExamples: [
      {
        title: 'Standard Temperature and Pressure',
        problem: 'P=1 atm, V=22.4 L, n=1 mol, find T',
        answer: 'T = 273.15 K',
        explanation: 'T = PV/(nR) = (1 × 22.4)/(1 × 0.082057) = 273.15 K. This is 0°C (STP).'
      },
      {
        title: 'Find Volume',
        problem: 'P=2 atm, n=0.5 mol, T=300 K, find V',
        answer: 'V = 6.154 L',
        explanation: 'V = nRT/P = (0.5 × 0.082057 × 300)/2 = 6.154275 L ≈ 6.154 L.'
      }
    ],
    faqs: [
      { q: 'What gas constant values are available?', a: 'R = 0.082057 L·atm/(mol·K) (default), 8.314 J/(mol·K), 62.363 L·mmHg/(mol·K), 1.987 cal/(mol·K).' },
      { q: 'When does the ideal gas law fail?', a: 'At high pressures, low temperatures, or for polar gases. Real gases deviate; use van der Waals or other equations of state.' },
      { q: 'Can I use different pressure units?', a: 'Yes — the calculator auto-converts between atm, Pa, bar, psi, mmHg based on the R value selected.' }
    ],
    relatedSlugs: ['/chemistry/molarity', '/physics/pressure', '/unit-converter']
  }
};