export function getFinalState(nums: number[], k: number, multiplier: number): number[] {
  // the array is small: find the first minimum each time
  for (let op = 0; op < k; op++) {
    let best = 0;
    for (let i = 1; i < nums.length; i++) if (nums[i] < nums[best]) best = i;
    nums[best] *= multiplier;
  }
  return nums;
}
