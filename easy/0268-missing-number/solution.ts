export function missingNumber(nums: number[]): number {
  // XOR every index 0..n and every value: all present numbers cancel out.
  let missing = nums.length;
  for (let i = 0; i < nums.length; i++) missing ^= i ^ nums[i];
  return missing;
}
