export function isMonotonic(nums: number[]): boolean {
  let up = true, down = true;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) down = false; // one rise rules out non-increasing
    else if (nums[i] < nums[i - 1]) up = false; // one fall rules out non-decreasing
  }
  return up || down;
}
