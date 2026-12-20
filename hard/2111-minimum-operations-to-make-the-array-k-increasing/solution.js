/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kIncreasing = function (arr, k) {
  let ops = 0;
  for (let start = 0; start < k; start++) {
    // the chain start, start + k, start + 2k, ... must become non-decreasing
    const tails = []; // tails[L] = smallest tail of a non-decreasing subsequence of length L + 1
    let length = 0;
    for (let i = start; i < arr.length; i += k) {
      const x = arr[i];
      // first tail strictly greater than x: equal values may extend the subsequence
      let lo = 0;
      let hi = tails.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] <= x) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = x;
      length++;
    }
    ops += length - tails.length; // keep the longest non-decreasing subsequence, change the rest
  }
  return ops;
};

module.exports = { kIncreasing };
