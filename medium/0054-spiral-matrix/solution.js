/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function (matrix) {
  const result = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]); // top row, left to right
    for (let r = top + 1; r <= bottom; r++) result.push(matrix[r][right]); // right column, downwards
    if (top < bottom && left < right) {
      // a ring that is more than one line thick
      for (let c = right - 1; c >= left; c--) result.push(matrix[bottom][c]); // bottom row, right to left
      for (let r = bottom - 1; r > top; r--) result.push(matrix[r][left]); // left column, upwards
    }
    top++;
    bottom--;
    left++;
    right--;
  }
  return result;
};

module.exports = { spiralOrder };
