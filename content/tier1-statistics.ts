/**
 * Tier 1 — Statistics Calculator (/statistics)
 */

import { CalculatorContent } from './tier1';

export const TIER1_STATISTICS: CalculatorContent = {
  slug: '/statistics',
  metaTitle: 'Descriptive Statistics Calculator — Mean, Median, Std Dev, Box Plot',
  metaDescription: 'Calculates mean, median, mode, sample/population variance, standard deviation, IQR, and SVG box plots. Free for students.',
  h1: 'Descriptive Statistics Calculator',
  intro: 'Enter a data set (comma or space separated) to compute count, mean, median, mode(s), sample variance (Bessel n−1), population variance, sample standard deviation, population standard deviation, minimum, maximum, range, Q1, Q3, IQR, and outlier detection via Tukey\'s fences (1.5×IQR). An SVG box plot visualizes the five-number summary with whiskers and outlier points. Toggle between sample and population formulas for variance and standard deviation. The derivation tape shows the sum of squared deviations and the division step.',
  workedExamples: [
    {
      title: 'Sample Statistics for Small Data Set',
      problem: 'Data: [2, 4, 6, 8, 10]',
      answer: 'Mean = 6; Sample s = √10 ≈ 3.1623; Population σ = √8 ≈ 2.8284',
      explanation: 'Mean = (2+4+6+8+10)/5 = 6. Deviations²: 16, 4, 0, 4, 16 → Sum = 40. Sample variance = 40/4 = 10. Population variance = 40/5 = 8.'
    },
    {
      title: 'Outlier Detection with Box Plot',
      problem: 'Data: [1, 2, 2, 3, 4, 7, 9, 50]',
      answer: 'Q1 = 2, Q3 = 7, IQR = 5; Fences: −5.5 to 14.5; Outlier: 50',
      explanation: 'IQR = 7−2 = 5. Lower fence = 2 − 7.5 = −5.5. Upper fence = 7 + 7.5 = 14.5. Value 50 exceeds upper fence and is marked as an outlier on the box plot.'
    }
  ],
  faqs: [
    { q: 'What is the difference between sample and population standard deviation?', a: 'Sample uses Bessel\'s correction (divides by n−1) for an unbiased estimator; population divides by n. Use sample for data drawn from a larger population.' },
    { q: 'How are outliers identified?', a: 'Tukey\'s method: values below Q1 − 1.5×IQR or above Q3 + 1.5×IQR are flagged as outliers and shown as separate points on the box plot.' },
    { q: 'Can I copy the box plot as an image?', a: 'Right-click the SVG box plot and select "Save image as…" to download it as a scalable vector graphic.' }
  ],
  relatedSlugs: ['/standard-deviation', '/mean-median-mode', '/probability']
};