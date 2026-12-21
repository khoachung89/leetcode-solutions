export function consecutiveSetBits(n: number): boolean {
  // bit i of n & (n >> 1) is set exactly when bits i and i + 1 of n are both set
  const pairs = n & (n >> 1);
  return pairs !== 0 && (pairs & (pairs - 1)) === 0; // exactly one such bit
}
