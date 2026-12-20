/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} coordinates
 * @return {number[]}
 */
var countBlackBlocks = function (m, n, coordinates) {
  const blocks = new Map(); // top-left cell of a 2x2 block -> black cells inside it
  for (const [x, y] of coordinates) {
    for (let a = x - 1; a <= x; a++) {
      for (let b = y - 1; b <= y; b++) {
        if (a >= 0 && a < m - 1 && b >= 0 && b < n - 1) {
          const key = a * n + b; // below 1e10, exact in a double
          blocks.set(key, (blocks.get(key) || 0) + 1);
        }
      }
    }
  }
  const result = [0, 0, 0, 0, 0];
  for (const count of blocks.values()) result[count]++;
  result[0] = (m - 1) * (n - 1) - blocks.size;
  return result;
};

module.exports = { countBlackBlocks };
