export function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  const CAP = 4e9; // any lcm above the answer range counts nothing, so cap it
  const gcd = (x: number, y: number): number => {
    while (y) [x, y] = [y, x % y];
    return x;
  };
  const lcm = (x: number, y: number): number => Math.min((x / gcd(x, y)) * y, CAP);

  const ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c);
  const abc = lcm(ab, c);
  const count = (x: number): number =>
    Math.floor(x / a) + Math.floor(x / b) + Math.floor(x / c) -
    Math.floor(x / ab) - Math.floor(x / ac) - Math.floor(x / bc) +
    Math.floor(x / abc);

  let lo = 1, hi = 2e9;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) >= n) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
