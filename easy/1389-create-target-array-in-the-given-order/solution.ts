export function createTargetArray(nums: number[], index: number[]): number[] {
  const target: number[] = [];
  for (let k = 0; k < nums.length; k++) {
    target.splice(index[k], 0, nums[k]); // insert, shifting the tail right
  }
  return target;
}
