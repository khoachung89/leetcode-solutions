/**
 * @param {number} n
 * @return {boolean}
 */
var winnerSquareGame = function (n) {
  // win[k]: the player to move with k stones left wins.
  const win = new Uint8Array(n + 1);
  for (let k = 1; k <= n; k++) {
    for (let j = 1; j * j <= k; j++) {
      if (!win[k - j * j]) { // leave the opponent a losing pile
        win[k] = 1;
        break;
      }
    }
  }
  return win[n] === 1;
};

module.exports = { winnerSquareGame };
