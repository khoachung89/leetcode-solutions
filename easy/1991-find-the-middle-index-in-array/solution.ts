export function findMiddleIndex(nums: number[]): number {
  const total = nums.reduce((s, x) => s + x, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i; // left sum equals right sum
    left += nums[i];
  }
  return -1;
}
