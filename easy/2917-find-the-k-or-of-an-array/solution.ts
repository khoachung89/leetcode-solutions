export function findKOr(nums: number[], k: number): number {
  let result = 0;
  for (let bit = 0; bit < 31; bit++) {
    // Count how many numbers have this bit set.
    let count = 0;
    for (const x of nums) count += (x >> bit) & 1;
    if (count >= k) result |= 1 << bit;
  }
  return result;
}
