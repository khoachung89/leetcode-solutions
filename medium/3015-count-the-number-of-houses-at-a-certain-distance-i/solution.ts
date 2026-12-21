export function countOfPairs(n: number, x: number, y: number): number[] {
  const res: number[] = new Array(n).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      // walk the line, or go through the extra street in either direction
      const d = Math.min(j - i, Math.abs(i - x) + 1 + Math.abs(j - y), Math.abs(i - y) + 1 + Math.abs(j - x));
      res[d - 1] += 2; // ordered pairs: (i, j) and (j, i)
    }
  }
  return res;
}
