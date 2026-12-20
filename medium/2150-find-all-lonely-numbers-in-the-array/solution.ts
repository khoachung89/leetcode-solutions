export function findLonely(nums: number[]): number[] {
  const count = new Map<number, number>();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  // lonely: seen exactly once, and neither neighbour value is present
  const result: number[] = [];
  for (const [x, c] of count) {
    if (c === 1 && !count.has(x - 1) && !count.has(x + 1)) result.push(x);
  }
  return result;
}
