export function topKFrequent(nums: number[], k: number): number[] {
  const count = new Map<number, number>();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  // buckets[f] = values that appear exactly f times (f is at most nums.length).
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [x, f] of count) buckets[f].push(x);
  const ans: number[] = [];
  for (let f = nums.length; f > 0; f--) {
    // highest frequency first
    for (const x of buckets[f]) {
      ans.push(x);
      if (ans.length === k) return ans;
    }
  }
  return ans;
}
