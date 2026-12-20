export function missingRolls(rolls: number[], mean: number, n: number): number[] {
  const need = mean * (rolls.length + n) - rolls.reduce((a, b) => a + b, 0);
  if (need < n || need > 6 * n) return [];
  // spread the total evenly: everyone gets the base, the first `extra` get one more
  const base = Math.floor(need / n);
  const extra = need % n;
  const result: number[] = [];
  for (let i = 0; i < n; i++) result.push(i < extra ? base + 1 : base);
  return result;
}
