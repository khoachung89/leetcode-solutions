export function minOperations(nums: number[], k: number): number {
  const seen = new Set<number>();
  let ops = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    ops++;
    if (nums[i] <= k) {
      seen.add(nums[i]);
      if (seen.size === k) return ops;
    }
  }
  return ops;
}
