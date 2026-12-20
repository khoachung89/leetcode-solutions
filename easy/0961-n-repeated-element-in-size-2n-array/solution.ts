export function repeatedNTimes(nums: number[]): number {
  // Every other value appears once, so the first value seen twice is the answer.
  const seen = new Set<number>();
  for (const x of nums) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return -1;
}
