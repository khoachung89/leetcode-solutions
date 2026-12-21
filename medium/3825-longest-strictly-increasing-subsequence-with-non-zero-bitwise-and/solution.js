/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  let best = 0;
  // A non-zero AND means some bit is set in every chosen element.
  for (let b = 0; b < 30; b++) {
    const tails = []; // tails[L] = smallest last value of an increasing run of length L + 1
    for (const x of nums) {
      if (((x >> b) & 1) === 0) continue;
      let lo = 0, hi = tails.length; // first tail >= x
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = x;
    }
    best = Math.max(best, tails.length);
  }
  return best;
};

module.exports = { longestSubsequence };
