export function hammingWeight(n: number): number {
  let count = 0;
  // "&" yields a signed 32-bit value, but the bit pattern is what matters and it reaches 0 all the same.
  while (n !== 0) {
    n &= n - 1; // clears the lowest set bit
    count++;
  }
  return count;
}
