/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumLength = function (nums) {
  // A valid subsequence has every neighbour sum of the same parity:
  // all even sums -> all values share one parity; all odd sums -> parities alternate.
  let even = 0, odd = 0;
  let alt = 0; // longest alternating-parity subsequence, built greedily
  let last = -1; // parity of the last value taken into alt
  for (const x of nums) {
    const p = x & 1;
    if (p === 0) even++;
    else odd++;
    if (p !== last) {
      alt++;
      last = p;
    }
  }
  return Math.max(even, odd, alt);
};

module.exports = { maximumLength };
