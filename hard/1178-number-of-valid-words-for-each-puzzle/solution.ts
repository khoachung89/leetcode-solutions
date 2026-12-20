export function findNumOfValidWords(words: string[], puzzles: string[]): number[] {
  const maskOf = (s: string, from = 0): number => {
    let m = 0;
    for (let i = from; i < s.length; i++) m |= 1 << (s.charCodeAt(i) - 97);
    return m;
  };
  const bits = (x: number): number => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };

  // Only the set of letters of a word matters; more than 7 letters never fits.
  const count = new Map<number, number>();
  for (const w of words) {
    const m = maskOf(w);
    if (bits(m) <= 7) count.set(m, (count.get(m) ?? 0) + 1);
  }

  return puzzles.map((p) => {
    const first = 1 << (p.charCodeAt(0) - 97);
    const rest = maskOf(p, 1) & ~first;
    // Every subset of the other letters (at most 64), always with the first letter.
    let total = 0;
    for (let sub = rest; ; sub = (sub - 1) & rest) {
      total += count.get(sub | first) ?? 0;
      if (sub === 0) break;
    }
    return total;
  });
}
