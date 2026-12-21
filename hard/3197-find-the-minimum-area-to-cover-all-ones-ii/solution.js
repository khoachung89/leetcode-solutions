/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumSum = function (grid) {
  const n = grid.length, m = grid[0].length;
  // bounding-box area of the ones in rows [r0, r1) and columns [c0, c1); 0 if none
  const area = (r0, r1, c0, c1) => {
    let top = n, bottom = -1, left = m, right = -1;
    for (let r = r0; r < r1; r++) {
      for (let c = c0; c < c1; c++) {
        if (grid[r][c]) {
          if (r < top) top = r;
          if (r > bottom) bottom = r;
          if (c < left) left = c;
          if (c > right) right = c;
        }
      }
    }
    return bottom < 0 ? 0 : (bottom - top + 1) * (right - left + 1);
  };

  let best = Infinity;
  // three horizontal strips / three vertical strips
  for (let i = 1; i < n; i++)
    for (let j = i + 1; j < n; j++)
      best = Math.min(best, area(0, i, 0, m) + area(i, j, 0, m) + area(j, n, 0, m));
  for (let i = 1; i < m; i++)
    for (let j = i + 1; j < m; j++)
      best = Math.min(best, area(0, n, 0, i) + area(0, n, i, j) + area(0, n, j, m));
  // one full strip on one side, the other side split in two
  for (let i = 1; i < n; i++) {
    for (let j = 1; j < m; j++) {
      best = Math.min(best, area(0, i, 0, m) + area(i, n, 0, j) + area(i, n, j, m)); // top whole
      best = Math.min(best, area(i, n, 0, m) + area(0, i, 0, j) + area(0, i, j, m)); // bottom whole
      best = Math.min(best, area(0, n, 0, j) + area(0, i, j, m) + area(i, n, j, m)); // left whole
      best = Math.min(best, area(0, n, j, m) + area(0, i, 0, j) + area(i, n, 0, j)); // right whole
    }
  }
  return best;
};

module.exports = { minimumSum };
