export function subarraysDivByK(nums: number[], k: number): number {
  // count[r] = how many prefixes so far have sum ≡ r (mod k); the empty prefix has remainder 0.
  const count: number[] = new Array(k).fill(0);
  count[0] = 1;
  let prefix = 0;
  let total = 0;
  for (const x of nums) {
    prefix = (((prefix + x) % k) + k) % k; // keep the remainder non-negative
    total += count[prefix];
    count[prefix]++;
  }
  return total;
}
