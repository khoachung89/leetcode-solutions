/**
 * @param {number} n
 * @param {string[]} commands
 * @return {number}
 */
var finalPositionOfSnake = function (n, commands) {
  let row = 0, col = 0;
  for (const c of commands) {
    if (c === "UP") row--;
    else if (c === "DOWN") row++;
    else if (c === "LEFT") col--;
    else col++;
  }
  return row * n + col;
};

module.exports = { finalPositionOfSnake };
