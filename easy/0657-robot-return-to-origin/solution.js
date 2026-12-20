/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function (moves) {
  // Back at the origin exactly when ups cancel downs and lefts cancel rights.
  let x = 0;
  let y = 0;
  for (const m of moves) {
    if (m === "U") y++;
    else if (m === "D") y--;
    else if (m === "R") x++;
    else x--;
  }
  return x === 0 && y === 0;
};

module.exports = { judgeCircle };
