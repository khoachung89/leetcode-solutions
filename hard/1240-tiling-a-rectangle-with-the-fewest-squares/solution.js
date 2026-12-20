/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var tilingRectangle = function (n, m) {
  if (n > m) [n, m] = [m, n]; // n = height, m = width (fewer columns in the skyline)
  const heights = new Array(m).fill(0); // filled height of each column
  let best = n * m; // all 1 x 1 squares

  const dfs = (count) => {
    if (count >= best) return;
    let start = 0;
    for (let c = 1; c < m; c++) if (heights[c] < heights[start]) start = c; // leftmost lowest
    const low = heights[start];
    if (low === n) {
      best = count;
      return;
    }
    let end = start;
    while (end < m && heights[end] === low) end++;
    // biggest square that fits on this flat stretch and under the top
    const size = Math.min(end - start, n - low);
    for (let s = size; s >= 1; s--) {
      // big squares first find good answers early
      for (let c = start; c < start + s; c++) heights[c] += s;
      dfs(count + 1);
      for (let c = start; c < start + s; c++) heights[c] -= s;
    }
  };

  dfs(0);
  return best;
};

module.exports = { tilingRectangle };
