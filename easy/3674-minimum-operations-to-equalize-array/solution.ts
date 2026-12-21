export function minOperations(nums: number[]): number {
  // one AND over the whole array makes every element equal
  return nums.every((x) => x === nums[0]) ? 0 : 1;
}
