/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (mat, k) {
  // sums = the k smallest sums of one pick per row, over the rows merged so far.
  let sums = [0];
  for (const row of mat) {
    const next = [];
    for (const s of sums) for (const x of row) next.push(s + x);
    next.sort((a, b) => a - b);
    sums = next.slice(0, k);
  }
  return sums[k - 1];
};

module.exports = { kthSmallest };
