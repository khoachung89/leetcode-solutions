export function minimumPrefixLength(nums: number[]): number {
  let i = nums.length - 1;
  while (i > 0 && nums[i - 1] < nums[i]) i--;
  return i;
}
