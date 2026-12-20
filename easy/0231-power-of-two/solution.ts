export function isPowerOfTwo(n: number): boolean {
  // A power of two has exactly one set bit; n & (n - 1) clears the lowest set bit.
  return n > 0 && (n & (n - 1)) === 0;
}
