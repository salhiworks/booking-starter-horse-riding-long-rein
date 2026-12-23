/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text, the DARK surface that carries it, and the two
 * text colours a filled accent button may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#dfe2dc', // fog, a shade down
  dark: '#2c3a2c', // loden
  onAccent: ['#1c261c', '#f1f2ee'],
} as const;
