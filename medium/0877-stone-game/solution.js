/**
 * @param {number[]} piles
 * @return {boolean}
 */
var stoneGame = function (piles) {
  // diff[i] (for the current length L) = best score lead the player to move can get
  // on piles[i .. i+L-1]. Taking an end gives that pile minus the opponent's best lead.
  const n = piles.length;
  const diff = piles.slice();
  for (let length = 2; length <= n; length++) {
    for (let i = 0; i + length <= n; i++) {
      const j = i + length - 1;
      diff[i] = Math.max(piles[i] - diff[i + 1], piles[j] - diff[i]);
    }
  }
  return diff[0] > 0;
};

module.exports = { stoneGame };
