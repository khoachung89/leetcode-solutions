export function makeTheIntegerZero(num1: number, num2: number): number {
  // x can exceed 2^32, so count bits with division instead of bitwise operators
  const popcount = (v: number): number => {
    let c = 0;
    while (v > 0) {
      c += v % 2;
      v = Math.floor(v / 2);
    }
    return c;
  };
  for (let k = 1; k <= 60; k++) {
    const x = num1 - k * num2; // must be a sum of exactly k powers of two
    if (x < k) {
      if (num2 >= 0) break; // x only shrinks from here while k grows
      continue;
    }
    if (popcount(x) <= k) return k;
  }
  return -1;
}
