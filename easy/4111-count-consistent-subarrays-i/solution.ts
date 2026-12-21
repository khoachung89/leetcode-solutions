export function countConsistent(nums: number[]): number {
  const n = nums.length;
  let count = 0;
  for (let l = 0; l < n; l++) {
    let a = nums[l], m = nums[l];
    for (let r = l; r < n; r++) {
      a &= nums[r];
      m = Math.min(m, nums[r]);
      if (a === m) count++;
    }
  }
  return count;
}
