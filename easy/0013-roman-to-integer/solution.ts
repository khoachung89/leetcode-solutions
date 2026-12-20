const VALUE: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

export function romanToInt(s: string): number {
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const v = VALUE[s[i]];
    // A smaller symbol before a larger one is subtracted (IV, IX, XL, ...).
    if (i + 1 < s.length && v < VALUE[s[i + 1]]) total -= v;
    else total += v;
  }
  return total;
}
