/**
 * @param {number[][]} board
 * @return {number}
 */
var movesToChessboard = function (board) {
  const n = board.length;
  // Swaps never change which rows equal each other (or are complements), so a
  // solvable board has every cell equal to board[0][0] ^ board[i][0] ^ board[0][j].
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]) return -1;
    }
  }
  let rowOnes = 0;
  let colOnes = 0;
  let colMiss = 0;
  let rowMiss = 0;
  for (let i = 0; i < n; i++) {
    rowOnes += board[0][i];
    colOnes += board[i][0];
    // Count positions that differ from the pattern 1010...; each swap fixes two.
    if (board[0][i] === i % 2) colMiss++;
    if (board[i][0] === i % 2) rowMiss++;
  }
  const lo = Math.floor(n / 2);
  const hi = Math.floor((n + 1) / 2);
  if (rowOnes < lo || rowOnes > hi || colOnes < lo || colOnes > hi) return -1;
  if (n % 2) {
    // Only one of the two patterns is reachable: the one with an even mismatch.
    if (colMiss % 2) colMiss = n - colMiss;
    if (rowMiss % 2) rowMiss = n - rowMiss;
  } else {
    colMiss = Math.min(colMiss, n - colMiss);
    rowMiss = Math.min(rowMiss, n - rowMiss);
  }
  return (colMiss + rowMiss) / 2;
};

module.exports = { movesToChessboard };
