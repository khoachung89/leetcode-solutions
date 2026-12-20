/**
 * LeetCode passes the isBadVersion API to solution, which returns the search function
 * (the test harness does the same).
 */
export const solution = function (isBadVersion: (version: number) => boolean) {
  return function (n: number): number {
    let lo = 1;
    let hi = n; // the first bad version is always inside [lo, hi]
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (isBadVersion(mid)) hi = mid; // mid may be the first bad one
      else lo = mid + 1; // everything up to mid is good
    }
    return lo;
  };
};
