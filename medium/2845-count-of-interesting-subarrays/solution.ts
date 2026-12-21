export function countInterestingSubarrays(nums: number[], modulo: number, k: number): number {
  const seen = new Map<number, number>([[0, 1]]); // prefix count (mod modulo) -> how many prefixes have it
  let prefix = 0;
  let ans = 0;
  for (const x of nums) {
    if (x % modulo === k) prefix = (prefix + 1) % modulo;
    // need an earlier prefix p with (prefix - p) % modulo == k
    ans += seen.get((((prefix - k) % modulo) + modulo) % modulo) ?? 0;
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
  }
  return ans;
}
