export function splitArraySameAverage(nums: number[]): boolean {
  const n = nums.length;
  if (n < 2) return false;
  const total = nums.reduce((a, b) => a + b, 0);
  // Shift so the overall average is 0: a part has the same average iff its shifted sum is 0.
  const vals = nums.map((x) => x * n - total);
  const half = n >> 1;
  const left = vals.slice(0, half), right = vals.slice(half);

  const subsetSums = (arr: number[]): number[] => {
    const sums: number[] = new Array(1 << arr.length).fill(0);
    for (let mask = 1; mask < sums.length; mask++) {
      const low = mask & -mask;
      sums[mask] = sums[mask ^ low] + arr[31 - Math.clz32(low)];
    }
    return sums;
  };

  const ls = subsetSums(left), rs = subsetSums(right);
  const fullLeft = ls.length - 1, fullRight = rs.length - 1;
  const seen = new Set<number>();
  for (let mask = 1; mask <= fullLeft; mask++) {
    if (ls[mask] === 0) return true; // a non-empty part of the left half alone
    if (mask !== fullLeft) seen.add(ls[mask]);
  }
  for (let mask = 1; mask <= fullRight; mask++) {
    if (rs[mask] === 0) return true; // a non-empty part of the right half alone
    if (mask !== fullRight && seen.has(-rs[mask])) return true; // one piece from each half
  }
  return false;
}
