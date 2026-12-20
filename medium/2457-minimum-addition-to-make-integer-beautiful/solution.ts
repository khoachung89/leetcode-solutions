export function makeIntegerBeautiful(n: number, target: number): number {
  const digitSum = (v: number): number => {
    let s = 0;
    while (v > 0) {
      s += v % 10;
      v = Math.floor(v / 10);
    }
    return s;
  };
  // n <= 10^12, so every value here stays far below 2^53
  let x = n;
  let p = 10;
  while (digitSum(x) > target) {
    x = (Math.floor(x / p) + 1) * p; // zero out the lowest digits and carry one up
    p *= 10;
  }
  return x - n;
}
