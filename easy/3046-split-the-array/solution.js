/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isPossibleToSplit = function (nums) {
  // each half takes a value at most once, so no value may appear more than twice
  const count = new Map();
  for (const x of nums) {
    const c = (count.get(x) || 0) + 1;
    if (c > 2) return false;
    count.set(x, c);
  }
  return true;
};

module.exports = { isPossibleToSplit };
