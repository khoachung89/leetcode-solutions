/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findMissingElements = function (nums) {
  const present = new Set(nums);
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const res = [];
  for (let x = lo; x <= hi; x++) if (!present.has(x)) res.push(x);
  return res;
};

module.exports = { findMissingElements };
