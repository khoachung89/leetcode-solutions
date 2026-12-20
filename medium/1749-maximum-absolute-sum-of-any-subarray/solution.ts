export function maxAbsoluteSum(nums: number[]): number {
  // every subarray sum is a difference of two prefix sums (the empty prefix 0 included)
  let hi = 0, lo = 0, cur = 0;
  for (const x of nums) {
    cur += x;
    hi = Math.max(hi, cur);
    lo = Math.min(lo, cur);
  }
  return hi - lo;
}
