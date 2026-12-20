export function averageValue(nums: number[]): number {
  let total = 0;
  let count = 0;
  for (const x of nums) {
    if (x % 6 === 0) {
      // even and divisible by 3 means divisible by 6
      total += x;
      count++;
    }
  }
  return count ? Math.floor(total / count) : 0;
}
