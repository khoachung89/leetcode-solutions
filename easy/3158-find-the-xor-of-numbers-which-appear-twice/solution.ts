export function duplicateNumbersXOR(nums: number[]): number {
  const seen = new Set<number>();
  let result = 0;
  for (const x of nums) {
    if (seen.has(x)) result ^= x;
    else seen.add(x);
  }
  return result;
}
