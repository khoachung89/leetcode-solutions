export function findLucky(arr: number[]): number {
  const freq = new Map<number, number>();
  for (const x of arr) freq.set(x, (freq.get(x) ?? 0) + 1);
  let best = -1;
  for (const [value, times] of freq) {
    if (value === times && value > best) best = value;
  }
  return best;
}
