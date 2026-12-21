/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var canMakeSquare = function (grid) {
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      let black = 0;
      for (let r = i; r <= i + 1; r++) for (let c = j; c <= j + 1; c++) if (grid[r][c] === "B") black++;
      if (black !== 2) return true; // at most one change makes this 2 x 2 block uniform
    }
  }
  return false;
};

module.exports = { canMakeSquare };
