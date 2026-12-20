/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function (board) {
  // Bit 0 = current state, bit 1 = next state. Reading `cell & 1` always gives
  // the old state, so the first pass can write next states without a copy.
  const m = board.length;
  const n = board[0].length;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let live = 0;
      for (let r = Math.max(0, i - 1); r < Math.min(m, i + 2); r++) {
        for (let c = Math.max(0, j - 1); c < Math.min(n, j + 2); c++) {
          if (r !== i || c !== j) live += board[r][c] & 1;
        }
      }
      if (live === 3 || (live === 2 && (board[i][j] & 1) === 1)) board[i][j] |= 2;
    }
  }
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) board[i][j] >>= 1;
  }
};

module.exports = { gameOfLife };
