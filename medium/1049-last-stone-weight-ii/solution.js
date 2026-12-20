/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeightII = function (stones) {
  // Split stones into two groups; the answer is the smallest possible difference.
  const total = stones.reduce((a, b) => a + b, 0);
  const half = Math.floor(total / 2);
  const can = new Array(half + 1).fill(false); // can[s]: some subset sums to s
  can[0] = true;
  for (const w of stones) {
    for (let s = half; s >= w; s--) {
      if (can[s - w]) can[s] = true; // go downwards so each stone is used once
    }
  }
  for (let s = half; s >= 0; s--) {
    if (can[s]) return total - 2 * s;
  }
  return total;
};

module.exports = { lastStoneWeightII };
