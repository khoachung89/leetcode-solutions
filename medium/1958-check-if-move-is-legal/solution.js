/**
 * @param {character[][]} board
 * @param {number} rMove
 * @param {number} cMove
 * @param {character} color
 * @return {boolean}
 */
var checkMove = function (board, rMove, cMove, color) {
  const n = 8;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      let r = rMove + dr;
      let c = cMove + dc;
      let steps = 1;
      // walk over opposite-colored cells
      while (r >= 0 && r < n && c >= 0 && c < n && board[r][c] !== "." && board[r][c] !== color) {
        r += dr;
        c += dc;
        steps++;
      }
      // need at least one opposite cell, closed by our own color
      if (steps >= 2 && r >= 0 && r < n && c >= 0 && c < n && board[r][c] === color) return true;
    }
  }
  return false;
};

module.exports = { checkMove };
