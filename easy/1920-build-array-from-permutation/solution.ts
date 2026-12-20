export function buildArray(nums: number[]): number[] {
  const n = nums.length;
  // Pack the new value into each slot as old + n * new; both are below n.
  for (let i = 0; i < n; i++) nums[i] += n * (nums[nums[i]] % n);
  for (let i = 0; i < n; i++) nums[i] = Math.floor(nums[i] / n);
  return nums;
}
