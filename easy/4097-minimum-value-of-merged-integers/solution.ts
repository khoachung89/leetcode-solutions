export function minMergedInteger(nums: number[]): number {
  let best = Infinity;
  for (let i = 0; i < nums.length; i += 2) {
    best = Math.min(best, Number(String(nums[i]) + String(nums[i + 1])));
  }
  return best;
}
