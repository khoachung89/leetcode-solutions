export function hammingDistance(x: number, y: number): number {
  // Bits that differ are exactly the 1 bits of x XOR y; count them, clearing the lowest each time.
  let z = x ^ y;
  let count = 0;
  while (z !== 0) {
    z &= z - 1;
    count++;
  }
  return count;
}
