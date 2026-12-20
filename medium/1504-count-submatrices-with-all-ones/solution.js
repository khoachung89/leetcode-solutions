/**
 * @param {number[][]} mat
 * @return {number}
 */
var numSubmat = function (mat) {
  const cols = mat[0].length;
  const h = new Array(cols).fill(0); // run of 1s ending at the current row in each column
  let total = 0;
  for (const row of mat) {
    for (let j = 0; j < cols; j++) h[j] = row[j] === 1 ? h[j] + 1 : 0;
    const cnt = new Array(cols).fill(0); // submatrices with bottom-right corner at (row, j)
    const stack = []; // columns with strictly increasing heights
    for (let j = 0; j < cols; j++) {
      while (stack.length && h[stack[stack.length - 1]] >= h[j]) stack.pop();
      if (stack.length) {
        const p = stack[stack.length - 1];
        cnt[j] = cnt[p] + h[j] * (j - p);
      } else {
        cnt[j] = h[j] * (j + 1);
      }
      stack.push(j);
      total += cnt[j];
    }
  }
  return total;
};

module.exports = { numSubmat };
