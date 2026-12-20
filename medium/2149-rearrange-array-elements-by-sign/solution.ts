export function rearrangeArray(nums: number[]): number[] {
  const result: number[] = new Array(nums.length);
  let pos = 0, neg = 1; // next even slot for a positive, next odd slot for a negative
  for (const x of nums) {
    if (x > 0) {
      result[pos] = x;
      pos += 2;
    } else {
      result[neg] = x;
      neg += 2;
    }
  }
  return result;
}
