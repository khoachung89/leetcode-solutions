export function numberOfSubarrays(nums: number[], k: number): number {
  // seen[p] = how many prefixes contain exactly p odd numbers
  const seen: number[] = new Array(nums.length + 1).fill(0);
  seen[0] = 1;
  let odd = 0;
  let total = 0;
  for (const x of nums) {
    odd += x & 1;
    if (odd >= k) total += seen[odd - k];
    seen[odd]++;
  }
  return total;
}
