/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function (citations) {
  // citations is sorted ascending. Find the first index i with
  // citations[i] >= n - i; then the n - i papers from i on all qualify.
  const n = citations.length;
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (citations[mid] >= n - mid) hi = mid;
    else lo = mid + 1;
  }
  return n - lo;
};

module.exports = { hIndex };
