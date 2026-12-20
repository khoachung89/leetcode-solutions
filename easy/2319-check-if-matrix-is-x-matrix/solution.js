/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var checkXMatrix = function (grid) {
  const n = grid.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const onDiagonal = i === j || i + j === n - 1;
      // diagonal cells must be non-zero, every other cell zero
      if (onDiagonal === (grid[i][j] === 0)) return false;
    }
  }
  return true;
};

module.exports = { checkXMatrix };
