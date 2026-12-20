export function sumOfUnique(nums: number[]): number {
  const count = new Map<number, number>();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let sum = 0;
  for (const [v, c] of count) if (c === 1) sum += v;
  return sum;
}
