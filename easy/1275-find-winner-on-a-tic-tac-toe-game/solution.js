/**
 * @param {number[][]} moves
 * @return {string}
 */
var tictactoe = function (moves) {
  // Player A adds +1 to each line it touches, player B adds -1.
  // A line whose total reaches +3 or -3 is three in a row.
  const rows = [0, 0, 0], cols = [0, 0, 0];
  let diag = 0, anti = 0;
  for (let k = 0; k < moves.length; k++) {
    const [r, c] = moves[k];
    const d = k % 2 === 0 ? 1 : -1;
    rows[r] += d;
    cols[c] += d;
    if (r === c) diag += d;
    if (r + c === 2) anti += d;
    if (Math.abs(rows[r]) === 3 || Math.abs(cols[c]) === 3 ||
        Math.abs(diag) === 3 || Math.abs(anti) === 3) {
      return d === 1 ? "A" : "B";
    }
  }
  return moves.length === 9 ? "Draw" : "Pending";
};

module.exports = { tictactoe };
