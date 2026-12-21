export function extremumRatioSum(nums: number[]): number {
  const n = nums.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    let mx = nums[i], mn = nums[i];
    for (let j = i; j < n; j++) { // extend the subarray one element at a time
      if (nums[j] > mx) mx = nums[j];
      if (nums[j] < mn) mn = nums[j];
      total += mx / mn;
    }
  }
  return total;
}
