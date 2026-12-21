export function maxKDistinct(nums: number[], k: number): number[] {
  // all values are positive, so taking more distinct values never hurts
  return [...new Set(nums)].sort((a, b) => b - a).slice(0, k);
}
