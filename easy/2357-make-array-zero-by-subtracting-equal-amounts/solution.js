/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  // Each operation removes exactly one distinct positive value.
  const distinct = new Set();
  for (const x of nums) if (x > 0) distinct.add(x);
  return distinct.size;
};

module.exports = { minimumOperations };
