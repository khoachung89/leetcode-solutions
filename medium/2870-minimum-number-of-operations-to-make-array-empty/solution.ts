export function minOperations(nums: number[]): number {
  const count = new Map<number, number>();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let ops = 0;
  for (const c of count.values()) {
    if (c === 1) return -1;
    ops += Math.floor((c + 2) / 3); // ceil(c / 3)
  }
  return ops;
}
