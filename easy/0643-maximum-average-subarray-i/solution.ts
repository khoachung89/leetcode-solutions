export function findMaxAverage(nums: number[], k: number): number {
  let window = 0;
  for (let i = 0; i < k; i++) window += nums[i];
  let best = window;
  for (let i = k; i < nums.length; i++) {
    window += nums[i] - nums[i - k]; // slide: add the new element, drop the oldest
    best = Math.max(best, window);
  }
  return best / k;
}
