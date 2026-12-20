/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var findDiagonalOrder = function (nums) {
  const buckets = []; // buckets[d] = values with row + col == d
  // Rows from the bottom up, so each diagonal is filled bottom-left first.
  for (let i = nums.length - 1; i >= 0; i--) {
    for (let j = 0; j < nums[i].length; j++) {
      const d = i + j;
      while (buckets.length <= d) buckets.push([]);
      buckets[d].push(nums[i][j]);
    }
  }
  const result = [];
  for (const bucket of buckets) for (const v of bucket) result.push(v);
  return result;
};

module.exports = { findDiagonalOrder };
