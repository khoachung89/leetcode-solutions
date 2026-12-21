/**
 * @param {number} k
 * @return {number}
 */
var minOperations = function (k) {
  let best = k - 1; // grow the single 1 up to k
  // final value a for every copy: (a - 1) increments, then ceil(k / a) - 1 duplications
  for (let a = 1; a <= k; a++) {
    const copies = Math.ceil(k / a);
    best = Math.min(best, a - 1 + (copies - 1));
    if (a - 1 > best) break; // increments alone already cost more than the best answer
  }
  return best;
};

module.exports = { minOperations };
