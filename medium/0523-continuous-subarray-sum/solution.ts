export function checkSubarraySum(nums: number[], k: number): boolean {
  // Earliest prefix length for each remainder; the empty prefix has remainder 0.
  const first = new Map<number, number>([[0, 0]]);
  let rem = 0;
  for (let i = 1; i <= nums.length; i++) {
    rem = (rem + nums[i - 1]) % k;
    const j = first.get(rem);
    if (j !== undefined) {
      if (i - j >= 2) return true; // subarray of length >= 2
    } else {
      first.set(rem, i);
    }
  }
  return false;
}
