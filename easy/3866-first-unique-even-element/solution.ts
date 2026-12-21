export function firstUniqueEven(nums: number[]): number {
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  for (const x of nums) if (x % 2 === 0 && freq.get(x) === 1) return x;
  return -1;
}
