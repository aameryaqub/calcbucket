/**
 * Tier 1 — Programmer Calculator (/programmer)
 */

import { CalculatorContent } from './tier1';

export const TIER1_PROGRAMMER: CalculatorContent = {
  slug: '/programmer',
  metaTitle: '64-Bit Programmer Calculator — HEX/DEC/OCT/BIN, Bitwise, Two\'s Complement',
  metaDescription: 'Synchronized HEX, DEC, OCT, BIN registers with 64 clickable bit toggles, bitwise logic (AND, OR, XOR, NOT, shifts), and signed/unsigned display.',
  h1: '64-Bit Programmer Calculator',
  intro: 'Enter a value in any base (hex with 0x, decimal, octal with 0o, binary with 0b) and all four bases update instantly. The 64-bit register shows each bit as a clickable toggle (bit 63 down to 0). Click any bit to flip it; all bases re-sync. Bitwise operations (AND, OR, XOR, NOT, SHL, SHR, SAR) apply to the current value. Signed (two\'s complement) and unsigned decimal interpretations are shown below the bit grid. Values are treated as 64-bit unsigned internally (0 to 2⁶⁴−1).',
  workedExamples: [
    {
      title: 'Bitwise AND Mask',
      problem: '0xFF AND 0x0F',
      answer: '0x0F (15 decimal, 0b1111)',
      explanation: '0xFF = 0b11111111, 0x0F = 0b00001111. AND keeps only the low 4 bits: 0b00001111 = 0x0F.'
    },
    {
      title: 'XOR Toggle Pattern',
      problem: '0b1010 XOR 0b1100',
      answer: '0b0110 (6 decimal, 0x06)',
      explanation: '1010 ⊕ 1100 = 0110. XOR flips bits where operands differ: positions 3 and 2 differ, so result has 1s there.'
    }
  ],
  faqs: [
    { q: 'How do I enter a negative number in two\'s complement?', a: 'Enter the unsigned 64-bit representation (e.g., for −1 enter 0xFFFFFFFFFFFFFFFF). The signed display will show −1 (two\'s complement).' },
    { q: 'What does SAR do differently from SHR?', a: 'SAR (Shift Arithmetic Right) preserves the sign bit for signed numbers, while SHR (Logical Right) fills with zeros. Use SAR for signed division by powers of two.' },
    { q: 'Are the bit toggles 0-indexed or 1-indexed?', a: 'Bit 0 is the least significant bit (rightmost). Bit 63 is the sign bit for signed 64-bit integers.' }
  ],
  relatedSlugs: ['/exponents', '/scientific-notation', '/probability']
};