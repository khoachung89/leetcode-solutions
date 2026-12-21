export function transformArray(nums: number[]): number[] {
  const evens = nums.filter((x) => x % 2 === 0).length;
  return nums.map((_, i) => (i < evens ? 0 : 1));
}
