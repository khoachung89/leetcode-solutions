export function maxAlternatingSum(nums: number[]): number {
  // even: best sum ending after an added pick; odd: best sum ending after a subtracted pick (or empty)
  let even = 0, odd = 0;
  for (const x of nums) {
    const e = Math.max(even, odd + x);
    const o = Math.max(odd, even - x);
    even = e;
    odd = o;
  }
  return even;
}
