/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var minAdjacentSwaps = function (nums, a, b) {
  const MOD = 1000000007;
  // Label each value 0 (< a), 1 (in [a, b]) or 2 (> b) and count inversions of the labels.
  const seen = [0, 0, 0];
  let swaps = 0; // at most n^2 / 2 = 5e9, exact in a double
  for (const v of nums) {
    const label = v < a ? 0 : v <= b ? 1 : 2;
    for (let higher = label + 1; higher < 3; higher++) swaps += seen[higher];
    seen[label]++;
  }
  return swaps % MOD;
};

module.exports = { minAdjacentSwaps };
