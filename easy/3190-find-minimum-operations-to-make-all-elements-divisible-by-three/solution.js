/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  // remainder 1 or 2 is always one step from a multiple of 3
  let ops = 0;
  for (const x of nums) if (x % 3 !== 0) ops++;
  return ops;
};

module.exports = { minimumOperations };
