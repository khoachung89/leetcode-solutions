/**
 * @param {character[][]} board
 * @return {number}
 */
var countBattleships = function (board) {
  let count = 0;
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      // Count only the top-left cell of each ship.
      if (
        board[r][c] === "X" &&
        (r === 0 || board[r - 1][c] !== "X") &&
        (c === 0 || board[r][c - 1] !== "X")
      ) {
        count++;
      }
    }
  }
  return count;
};

module.exports = { countBattleships };
