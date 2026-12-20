export function maximumXOR(nums: number[]): number {
  // an operation can only clear bits, so any bit set in some number can be kept
  // in exactly one number; the best XOR is the OR of everything
  let result = 0;
  for (const x of nums) result |= x;
  return result;
}
