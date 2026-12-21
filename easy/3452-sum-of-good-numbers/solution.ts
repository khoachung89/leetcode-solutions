export function sumOfGoodNumbers(nums: number[], k: number): number {
  const n = nums.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    if ((i - k < 0 || x > nums[i - k]) && (i + k >= n || x > nums[i + k])) total += x;
  }
  return total;
}
