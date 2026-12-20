/**
 * @param {string[]} board
 * @return {boolean}
 */
var validTicTacToe = function (board) {
  let x = 0,
    o = 0;
  for (const row of board)
    for (const ch of row) {
      if (ch === "X") x++;
      else if (ch === "O") o++;
    }
  const wins = (p) => {
    const at = (r, c) => board[r][c] === p;
    for (let i = 0; i < 3; i++) {
      if (at(i, 0) && at(i, 1) && at(i, 2)) return true;
      if (at(0, i) && at(1, i) && at(2, i)) return true;
    }
    return (at(0, 0) && at(1, 1) && at(2, 2)) || (at(0, 2) && at(1, 1) && at(2, 0));
  };
  if (o > x || x > o + 1) return false; // X moves first, players alternate
  if (wins("X") && x !== o + 1) return false; // after X's winning move X is one ahead
  if (wins("O") && x !== o) return false; // after O's winning move the counts are equal
  return true;
};

module.exports = { validTicTacToe };
