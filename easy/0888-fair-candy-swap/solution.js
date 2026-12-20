/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
var fairCandySwap = function (aliceSizes, bobSizes) {
  // After swapping x (Alice's) for y (Bob's) the totals match iff y - x = (sumB - sumA) / 2.
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const delta = (sum(bobSizes) - sum(aliceSizes)) / 2;
  const bob = new Set(bobSizes);
  for (const x of aliceSizes) {
    if (bob.has(x + delta)) return [x, x + delta];
  }
  return [];
};

module.exports = { fairCandySwap };
