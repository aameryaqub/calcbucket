import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import UnitConverter from '@/components/calculators/UnitConverter';

type ConverterCategory = 'length' | 'area' | 'volume' | 'mass' | 'temperature' | 'speed';

const META: Record<ConverterCategory, { title: string; description: string; intro: string; faqs: { q: string; a: string }[] }> = {
  length: {
    title: 'Length Converter — m, km, miles, feet, inches',
    description: 'Convert between meters, kilometers, miles, feet, inches, cm, mm, yards and nautical miles.',
    intro: 'Convert length and distance between metric and US customary units.',
    faqs: [{ q: 'How many feet in a mile?', a: '1 mile = 5,280 feet = 1,760 yards = 1.609344 kilometers.' }, { q: 'What is a nautical mile?', a: '1 nautical mile = 1,852 meters, used in maritime and aviation navigation.' }],
  },
  area: {
    title: 'Area Converter — m², km², acres, hectares, ft²',
    description: 'Convert between square meters, square kilometers, acres, hectares, and square feet.',
    intro: 'Convert area measurements between metric and US units.',
    faqs: [{ q: 'How many acres in a square mile?', a: '1 square mile = 640 acres = 259 hectares.' }, { q: 'What is a hectare?', a: 'A hectare = 10,000 m² ≈ 2.471 acres. Used internationally for land measurement.' }],
  },
  volume: {
    title: 'Volume Converter — Liters, Gallons, mL, Cups, fl oz',
    description: 'Convert between liters, milliliters, US gallons, fluid ounces, cups, pints, and quarts.',
    intro: 'Convert liquid and dry volume measurements between metric and US units.',
    faqs: [{ q: 'How many liters in a gallon?', a: '1 US gallon = 3.78541 liters. 1 UK gallon = 4.54609 liters.' }, { q: 'How many cups in a quart?', a: '1 US quart = 4 cups = 2 pints = 32 fluid ounces.' }],
  },
  mass: {
    title: 'Mass & Weight Converter — kg, lbs, grams, ounces',
    description: 'Convert between kilograms, grams, pounds, ounces, metric tons, and short tons.',
    intro: 'Convert mass measurements between metric and US customary units.',
    faqs: [{ q: 'What is the difference between mass and weight?', a: 'Mass is the amount of matter (kg). Weight is gravitational force (N). On Earth, 1 kg weighs about 9.81 N.' }, { q: 'How many pounds in a kilogram?', a: '1 kg = 2.20462 lbs. 1 lb = 0.453592 kg.' }],
  },
  temperature: {
    title: 'Temperature Converter — Celsius, Fahrenheit, Kelvin',
    description: 'Convert between Celsius, Fahrenheit, Kelvin, and Rankine temperature scales.',
    intro: 'Convert temperatures between all major scales including Celsius, Fahrenheit, Kelvin, and Rankine.',
    faqs: [{ q: 'What is absolute zero?', a: '0 K = −273.15°C = −459.67°F. It is the theoretical minimum temperature where particles have minimal kinetic energy.' }, { q: 'What is normal body temperature in Kelvin?', a: '37°C = 98.6°F = 310.15 K.' }],
  },
  speed: {
    title: 'Speed Converter — m/s, km/h, mph, knots',
    description: 'Convert between meters/second, km/h, mph, knots, feet/second, and Mach number.',
    intro: 'Convert speed and velocity between metric, imperial, and nautical units.',
    faqs: [{ q: 'How fast is Mach 1?', a: 'Mach 1 ≈ 343 m/s = 1,235 km/h = 767 mph at sea level (15°C). Speed of sound varies with altitude and temperature.' }, { q: 'What is a knot?', a: '1 knot = 1 nautical mile per hour = 1.852 km/h = 1.151 mph.' }],
  },
};

export async function generateStaticParams() {
  return (['length', 'area', 'volume', 'mass', 'temperature', 'speed'] as ConverterCategory[]).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: ConverterCategory } }): Promise<Metadata> {
  const m = META[params.slug] ?? META.length;
  return { title: m.title, description: m.description, alternates: { canonical: `https://calcbucket.com/converters/${params.slug}` } };
}

export default function ConverterPage({ params }: { params: { slug: ConverterCategory } }) {
  const m = META[params.slug] ?? META.length;
  return (
    <CalcPageShell
      title={m.title} h1={m.title.split(' — ')[0]}
      intro={m.intro}
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Unit Converter', href: '/unit-converter' }, { label: params.slug.charAt(0).toUpperCase() + params.slug.slice(1) }]}
      calculator={<UnitConverter category={params.slug} />}
      faqs={m.faqs}
      related={[{ href: '/unit-converter', label: 'All Unit Converters' }]}
    />
  );
}
