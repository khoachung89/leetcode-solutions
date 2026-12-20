export function makeSubKSumEqual(arr: number[], k: number): number {
  const n = arr.length;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(n, k);
  let total = 0;
  for (let start = 0; start < g; start++) {
    const group: number[] = [];
    for (let i = start; i < n; i += g) group.push(arr[i]);
    group.sort((a, b) => a - b);
    const median = group[group.length >> 1];
    for (const x of group) total += Math.abs(x - median);
  }
  return total;
}
