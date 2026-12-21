export function sortPermutation(nums: number[]): number {
  let k = -1; // all bits set
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i) k &= nums[i];
  }
  return k === -1 ? 0 : k;
}
