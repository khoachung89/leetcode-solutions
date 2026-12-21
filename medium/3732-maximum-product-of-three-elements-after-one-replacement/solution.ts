export function maxProduct(nums: number[]): number {
  // the replaced element becomes +-100000, the other two are the largest absolute values
  let a = 0, b = 0;
  for (const x of nums) {
    const v = Math.abs(x);
    if (v > a) {
      b = a;
      a = v;
    } else if (v > b) {
      b = v;
    }
  }
  return a * b * 100000;
}
