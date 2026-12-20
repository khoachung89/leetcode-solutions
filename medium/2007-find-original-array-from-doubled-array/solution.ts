export function findOriginalArray(changed: number[]): number[] {
  if (changed.length % 2) return [];
  const count = new Map<number, number>();
  for (const x of changed) count.set(x, (count.get(x) ?? 0) + 1);
  const keys = [...count.keys()].sort((a, b) => a - b);
  const original: number[] = [];
  // smallest first: the smallest value left can only be an original, never a double
  for (const x of keys) {
    const c = count.get(x)!;
    if (c === 0) continue;
    if (x === 0) {
      if (c % 2) return [];
      for (let i = 0; i < c / 2; i++) original.push(0);
      continue;
    }
    const d = count.get(2 * x) ?? 0;
    if (d < c) return [];
    count.set(2 * x, d - c);
    for (let i = 0; i < c; i++) original.push(x);
  }
  return original;
}
