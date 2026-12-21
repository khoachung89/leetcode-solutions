export function finalElement(nums: number[]): number {
  // Alice can keep either end at once; Bob can always hold her to the larger end.
  return Math.max(nums[0], nums[nums.length - 1]);
}
