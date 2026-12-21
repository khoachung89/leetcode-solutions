export function maxBalancedSubarray(nums: number[]): number {
  // A subarray (i, j] is balanced when the prefix states at i and j are equal:
  // same prefix XOR and same (evens - odds) balance.
  const first = new Map<string, number>([["0,0", 0]]);
  let xor = 0;
  let bal = 0;
  let best = 0;
  for (let j = 1; j <= nums.length; j++) {
    const x = nums[j - 1];
    xor ^= x;
    bal += x % 2 === 0 ? 1 : -1;
    const key = xor + "," + bal;
    const at = first.get(key);
    if (at !== undefined) best = Math.max(best, j - at);
    else first.set(key, j);
  }
  return best;
}
