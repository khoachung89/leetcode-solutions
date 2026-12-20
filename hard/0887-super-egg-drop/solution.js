/**
 * @param {number} k
 * @param {number} n
 * @return {number}
 */
var superEggDrop = function (k, n) {
  // cover[j] = most floors we can fully resolve with j eggs and the moves made so far.
  const cover = new Array(k + 1).fill(0);
  let moves = 0;
  while (cover[k] < n) {
    moves++;
    // One more move: drop once; breaking leaves j-1 eggs below, surviving leaves j eggs above.
    for (let j = k; j > 0; j--) cover[j] = cover[j - 1] + cover[j] + 1;
  }
  return moves;
};

module.exports = { superEggDrop };
