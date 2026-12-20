export function checkArithmeticSubarrays(nums: number[], l: number[], r: number[]): boolean[] {
  const isArithmetic = (lo: number, hi: number): boolean => {
    const k = hi - lo + 1;
    let mn = Infinity, mx = -Infinity;
    for (let i = lo; i <= hi; i++) {
      mn = Math.min(mn, nums[i]);
      mx = Math.max(mx, nums[i]);
    }
    if (mn === mx) return true;
    if ((mx - mn) % (k - 1) !== 0) return false;
    const d = (mx - mn) / (k - 1);
    const seen = new Set<number>();
    for (let i = lo; i <= hi; i++) {
      const v = nums[i];
      // each value must sit exactly on a step of the progression, once
      if ((v - mn) % d !== 0 || seen.has(v)) return false;
      seen.add(v);
    }
    return true;
  };
  return l.map((lo, q) => isArithmetic(lo, r[q]));
}
