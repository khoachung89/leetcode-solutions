export function minimumOperations(nums: number[]): number {
  const seen = new Set<number>();
  for (let i = nums.length - 1; i >= 0; i--) {
    // nums[0..i] must all be removed, three at a time
    if (seen.has(nums[i])) return Math.floor(i / 3) + 1;
    seen.add(nums[i]);
  }
  return 0;
}
