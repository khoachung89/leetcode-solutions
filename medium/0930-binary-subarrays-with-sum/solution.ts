export function numSubarraysWithSum(nums: number[], goal: number): number {
  // count[p] = how many prefixes seen so far have sum p
  const count: number[] = new Array(nums.length + 2).fill(0);
  count[0] = 1;
  let prefix = 0;
  let result = 0;
  for (const x of nums) {
    prefix += x;
    const need = prefix - goal; // an earlier prefix with this sum closes a subarray summing to goal
    if (need >= 0) result += count[need];
    count[prefix]++;
  }
  return result;
}
