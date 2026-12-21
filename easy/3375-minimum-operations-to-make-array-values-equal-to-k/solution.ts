export function minOperations(nums: number[], k: number): number {
  const above = new Set<number>();
  for (const x of nums) {
    if (x < k) return -1;
    if (x > k) above.add(x);
  }
  return above.size;
}
