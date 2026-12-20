/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rCenter
 * @param {number} cCenter
 * @return {number[][]}
 */
var allCellsDistOrder = function (rows, cols, rCenter, cCenter) {
  // Bucket sort: distances are small integers, at most (rows - 1) + (cols - 1).
  const buckets = Array.from({ length: rows + cols - 1 }, () => []);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      buckets[Math.abs(r - rCenter) + Math.abs(c - cCenter)].push([r, c]);
    }
  }
  return buckets.flat();
};

module.exports = { allCellsDistOrder };
