export function countKDifference(nums: number[], k: number): number {
  const count = new Map<number, number>(); // value -> occurrences seen so far
  let pairs = 0;
  for (const x of nums) {
    pairs += (count.get(x - k) ?? 0) + (count.get(x + k) ?? 0);
    count.set(x, (count.get(x) ?? 0) + 1);
  }
  return pairs;
}
