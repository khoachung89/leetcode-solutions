export function minOperations(nums: number[], k: number): number {
  let x = k;
  for (const v of nums) x ^= v;
  let bits = 0;
  while (x) {
    x &= x - 1;
    bits++;
  }
  return bits;
}
