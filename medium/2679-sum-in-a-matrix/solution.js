/**
 * @param {number[][]} nums
 * @return {number}
 */
var matrixSum = function (nums) {
  // Sort every row in descending order: step c removes column c of the sorted rows.
  const rows = nums.map((r) => [...r].sort((a, b) => b - a));
  let width = 0;
  for (const r of rows) width = Math.max(width, r.length);
  let total = 0;
  for (let c = 0; c < width; c++) {
    let best = 0;
    for (const r of rows) if (c < r.length && r[c] > best) best = r[c];
    total += best;
  }
  return total;
};

module.exports = { matrixSum };
