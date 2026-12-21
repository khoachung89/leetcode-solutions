export function minOperations(nums: number[], k: number): number {
  // each operation lowers the sum by exactly 1, so remove the remainder
  let sum = 0;
  for (const v of nums) sum += v;
  return sum % k;
}
