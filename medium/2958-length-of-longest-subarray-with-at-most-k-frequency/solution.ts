export function maxSubarrayLength(nums: number[], k: number): number {
  const freq = new Map<number, number>();
  let left = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    freq.set(x, (freq.get(x) ?? 0) + 1);
    while ((freq.get(x) as number) > k) {
      freq.set(nums[left], (freq.get(nums[left]) as number) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
