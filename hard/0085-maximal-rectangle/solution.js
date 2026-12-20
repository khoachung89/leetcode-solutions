/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function (matrix) {
  if (matrix.length === 0 || matrix[0].length === 0) return 0;
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0); // run of consecutive "1"s ending at the current row, per column
  let best = 0;
  for (const row of matrix) {
    for (let c = 0; c < cols; c++) heights[c] = row[c] === "1" ? heights[c] + 1 : 0;
    best = Math.max(best, largestInHistogram(heights));
  }
  return best;
};

function largestInHistogram(heights) {
  const stack = []; // indices of bars with increasing heights
  let best = 0;
  const n = heights.length;
  for (let i = 0; i <= n; i++) {
    const h = i < n ? heights[i] : 0;
    while (stack.length && heights[stack[stack.length - 1]] >= h) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, height * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
}

module.exports = { maximalRectangle };
