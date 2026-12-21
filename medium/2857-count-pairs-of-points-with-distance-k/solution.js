/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
var countPairs = function (coordinates, k) {
  const SHIFT = 2097152; // 2^21 > any coordinate XOR a small number
  const seen = new Map(); // x * SHIFT + y -> how many earlier points sit there
  let total = 0;
  for (const [x, y] of coordinates) {
    // The distance splits as a + (k - a) between the two XORs.
    for (let a = 0; a <= k; a++) {
      total += seen.get((x ^ a) * SHIFT + (y ^ (k - a))) || 0;
    }
    const key = x * SHIFT + y;
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  return total;
};

module.exports = { countPairs };
