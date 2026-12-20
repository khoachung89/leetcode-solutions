function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

export function isGoodArray(nums: number[]): boolean {
  let g = 0;
  for (const x of nums) {
    g = gcd(g, x);
    if (g === 1) return true; // gcd can only shrink, so 1 is final
  }
  return g === 1;
}
