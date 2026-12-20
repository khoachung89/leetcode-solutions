/**
 * Definition for isBadVersion() (the test harness passes it to solution):
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function (version) { ... };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function (isBadVersion) {
  /**
   * @param {integer} n Total versions
   * @return {integer} The first bad version
   */
  return function (n) {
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

module.exports = { solution };
