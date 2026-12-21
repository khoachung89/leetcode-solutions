export function minOperations(nums: number[], k: number): number {
  // removing the smallest each time removes exactly the values below k
  let count = 0;
  for (const x of nums) if (x < k) count++;
  return count;
}
