export function numberOfArrays(differences: number[], lower: number, upper: number): number {
  // Fix the first value at 0 and track the lowest and highest prefix sums.
  let cur = 0, lo = 0, hi = 0;
  for (const d of differences) {
    cur += d;
    lo = Math.min(lo, cur);
    hi = Math.max(hi, cur);
    if (hi - lo > upper - lower) return 0;
  }
  return upper - lower - (hi - lo) + 1;
}
