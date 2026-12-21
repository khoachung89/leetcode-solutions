export function peakValleyDifference(nums: number[]): number {
  let result = 0;
  for (let i = 1; i < nums.length - 1; i++) {
    if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) result += nums[i];
    else if (nums[i] < nums[i - 1] && nums[i] < nums[i + 1]) result -= nums[i];
  }
  return result;
}
