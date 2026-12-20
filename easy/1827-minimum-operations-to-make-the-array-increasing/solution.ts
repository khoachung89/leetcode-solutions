export function minOperations(nums: number[]): number {
  let ops = 0;
  let prev = nums[0];
  for (let i = 1; i < nums.length; i++) {
    // Raise nums[i] just enough to exceed prev; raising more only costs more.
    const need = Math.max(nums[i], prev + 1);
    ops += need - nums[i];
    prev = need;
  }
  return ops;
}
