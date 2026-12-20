/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function (n) {
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0;
  let bottom = n - 1;
  let left = 0;
  let right = n - 1;
  let value = 1;
  while (top <= bottom) {
    for (let c = left; c <= right; c++) matrix[top][c] = value++; // top row, left to right
    for (let r = top + 1; r <= bottom; r++) matrix[r][right] = value++; // right column, downwards
    if (top < bottom) {
      // the centre of an odd n is a single cell
      for (let c = right - 1; c >= left; c--) matrix[bottom][c] = value++; // bottom row, right to left
      for (let r = bottom - 1; r > top; r--) matrix[r][left] = value++; // left column, upwards
    }
    top++;
    bottom--;
    left++;
    right--;
  }
  return matrix;
};

module.exports = { generateMatrix };
