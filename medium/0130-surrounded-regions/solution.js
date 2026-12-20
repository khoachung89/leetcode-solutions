/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function (board) {
  const m = board.length;
  const n = board[0].length;
  // 1. Every 'O' on the border, and every 'O' connected to it, can escape: mark it '#'.
  const stack = [];
  for (let r = 0; r < m; r++) stack.push([r, 0], [r, n - 1]);
  for (let c = 0; c < n; c++) stack.push([0, c], [m - 1, c]);
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] !== "O") continue;
    board[r][c] = "#";
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  // 2. Remaining 'O's are enclosed: capture them. Restore the escaped ones.
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (board[r][c] === "O") board[r][c] = "X";
      else if (board[r][c] === "#") board[r][c] = "O";
    }
  }
};

module.exports = { solve };
