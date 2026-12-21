/**
 * @param {string} s
 * @param {number} encCost
 * @param {number} flatCost
 * @return {number}
 */
var minCost = function (s, encCost, flatCost) {
  const n = s.length;
  const ones = new Array(n + 1).fill(0); // prefix counts of sensitive positions
  for (let i = 0; i < n; i++) ones[i + 1] = ones[i] + (s[i] === "1" ? 1 : 0);
  // Costs stay below 1e15 < 2^53, so plain numbers are exact.
  const best = (lo, length) => {
    const x = ones[lo + length] - ones[lo];
    const keep = x === 0 ? flatCost : length * x * encCost;
    if (length % 2 === 1) return keep; // odd segments cannot be split
    const half = length / 2;
    return Math.min(keep, best(lo, half) + best(lo + half, half));
  };
  return best(0, n);
};

module.exports = { minCost };
