export function waysToSplitArray(nums: number[]): number {
  let total = 0;
  for (const x of nums) total += x;
  let left = 0;
  let ways = 0;
  // The left part must keep at least one element on the right.
  for (let i = 0; i < nums.length - 1; i++) {
    left += nums[i];
    if (left >= total - left) ways++;
  }
  return ways;
}
