/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var getBiggestThree = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const top = []; // up to three distinct sums, largest first

  const add = (v) => {
    if (top.includes(v)) return;
    top.push(v);
    top.sort((a, b) => b - a);
    if (top.length > 3) top.pop();
  };

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      add(grid[r][c]); // a rhombus of size 0 is one cell
      // top corner (r, c); left/right corners on row r + k; bottom on row r + 2k
      for (let k = 1; r + 2 * k < m && c - k >= 0 && c + k < n; k++) {
        let total = 0;
        for (let t = 0; t < k; t++) {
          total += grid[r + t][c + t]; // top -> right
          total += grid[r + k + t][c + k - t]; // right -> bottom
          total += grid[r + 2 * k - t][c - t]; // bottom -> left
          total += grid[r + k - t][c - k + t]; // left -> top
        }
        add(total);
      }
    }
  }
  return top;
};

module.exports = { getBiggestThree };
