/**
 * @param {character[][]} boxGrid
 * @return {character[][]}
 */
var rotateTheBox = function (boxGrid) {
  const m = boxGrid.length, n = boxGrid[0].length;
  const result = Array.from({ length: n }, () => new Array(m).fill("."));
  for (let i = 0; i < m; i++) {
    const col = m - 1 - i; // row i of the box becomes this column
    let land = n - 1; // lowest free cell a falling stone can reach
    for (let j = n - 1; j >= 0; j--) {
      const cell = boxGrid[i][j];
      if (cell === "*") {
        result[j][col] = "*";
        land = j - 1; // stones to the left stop on this obstacle
      } else if (cell === "#") {
        result[land][col] = "#";
        land--;
      }
    }
  }
  return result;
};

module.exports = { rotateTheBox };
