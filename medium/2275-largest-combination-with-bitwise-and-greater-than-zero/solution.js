/**
 * @param {number[]} candidates
 * @return {number}
 */
var largestCombination = function (candidates) {
  let best = 0;
  // The AND of a group is positive iff some bit is set in every member,
  // so the best group is all numbers sharing the most popular bit.
  for (let bit = 0; bit < 24; bit++) {
    // candidates are at most 10^7 < 2^24
    let count = 0;
    for (const x of candidates) {
      if ((x >> bit) & 1) count++;
    }
    best = Math.max(best, count);
  }
  return best;
};

module.exports = { largestCombination };
