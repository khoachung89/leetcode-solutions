/**
 * @param {number} N
 * @return {number[][]}
 */
var specialGrid = function (N) {
  const size = 1 << N;
  const grid = Array.from({ length: size }, () => new Array(size).fill(0));
  const fill = (r, c, side, start) => {
    if (side === 1) {
      grid[r][c] = start;
      return;
    }
    const half = side >> 1, block = half * half;
    fill(r, c + half, half, start); // top-right: smallest
    fill(r + half, c + half, half, start + block); // bottom-right
    fill(r + half, c, half, start + 2 * block); // bottom-left
    fill(r, c, half, start + 3 * block); // top-left: largest
  };
  fill(0, 0, size, 0);
  return grid;
};

module.exports = { specialGrid };
