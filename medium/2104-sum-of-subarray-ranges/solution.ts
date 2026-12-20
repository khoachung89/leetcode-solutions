// Sum over all subarrays of their max (useMax) or min, with a monotonic stack.
function sumOfExtremes(nums: number[], useMax: boolean): number {
  const n = nums.length;
  let total = 0;
  const stack: number[] = []; // indices; values monotonic (decreasing for max, increasing for min)
  // sweep with a sentinel index n that pops everything at the end
  for (let i = 0; i <= n; i++) {
    while (
      stack.length > 0 &&
      (i === n || (useMax ? nums[stack[stack.length - 1]] <= nums[i] : nums[stack[stack.length - 1]] >= nums[i]))
    ) {
      const j = stack.pop()!;
      const left = stack.length > 0 ? stack[stack.length - 1] : -1;
      // nums[j] is the extreme of every subarray starting in (left, j] and ending in [j, i)
      total += nums[j] * (j - left) * (i - j);
    }
    stack.push(i);
  }
  return total;
}

export function subArrayRanges(nums: number[]): number {
  // sum of ranges = (sum of every subarray's max) - (sum of every subarray's min)
  return sumOfExtremes(nums, true) - sumOfExtremes(nums, false);
}
