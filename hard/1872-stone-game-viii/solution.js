/**
 * @param {number[]} stones
 * @return {number}
 */
var stoneGameVIII = function (stones) {
  const n = stones.length;
  const prefix = new Array(n);
  prefix[0] = stones[0];
  for (let i = 1; i < n; i++) prefix[i] = prefix[i - 1] + stones[i];
  // best = best score difference for the player to move when the next merge
  // may end at any index >= i; ending at the last index is always allowed.
  let best = prefix[n - 1];
  for (let i = n - 2; i >= 1; i--) {
    best = Math.max(best, prefix[i] - best);
  }
  return best;
};

module.exports = { stoneGameVIII };
