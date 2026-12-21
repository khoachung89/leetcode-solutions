export function maxValidPairSum(nums: number[], k: number): number {
  let best = 0;
  let prefixMax = 0; // max of nums[0..j-k]
  for (let j = k; j < nums.length; j++) {
    prefixMax = Math.max(prefixMax, nums[j - k]);
    best = Math.max(best, prefixMax + nums[j]);
  }
  return best;
}
