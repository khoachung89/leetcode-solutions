export function countPartitions(nums: number[]): number {
  // left - right = total - 2 * left, which is even exactly when total is even.
  const total = nums.reduce((a, b) => a + b, 0);
  return total % 2 === 0 ? nums.length - 1 : 0;
}
