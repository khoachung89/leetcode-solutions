/**
 * @param {number[][]} envelopes
 * @return {number}
 */
var maxEnvelopes = function (envelopes) {
  // Width ascending; for equal widths, height descending so that two
  // envelopes of the same width can never both join an increasing run.
  envelopes.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  // tails[k] = smallest last height of a strictly increasing run of length k + 1.
  const tails = [];
  for (const [, h] of envelopes) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      // first index with tails[index] >= h
      const mid = (lo + hi) >> 1;
      if (tails[mid] < h) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = h; // appends when lo === tails.length
  }
  return tails.length;
};

module.exports = { maxEnvelopes };
