export function longestConsecutive(nums: number[]): number {
  const values = new Set(nums);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) continue; // x is not the start of its run
    let end = x;
    while (values.has(end + 1)) end++;
    best = Math.max(best, end - x + 1);
  }
  return best;
}
