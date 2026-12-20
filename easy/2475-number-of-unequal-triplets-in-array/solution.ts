export function unequalTriplets(nums: number[]): number {
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  const n = nums.length;
  let result = 0;
  let before = 0; // how many elements belong to the groups already processed
  // Pick one element from an earlier group, one from this group and one
  // from a later group: every triplet of three different values is
  // counted exactly once, with its middle value as "this group".
  for (const c of freq.values()) {
    const after = n - before - c;
    result += before * c * after;
    before += c;
  }
  return result;
}
