export function sumCounts(nums: number[]): number {
  const n = nums.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const seen = new Set<number>();
    for (let j = i; j < n; j++) {
      seen.add(nums[j]); // distinct values of nums[i..j]
      total += seen.size * seen.size;
    }
  }
  return total;
}
