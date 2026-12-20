/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  // Boyer-Moore vote: pair off different values; the majority survives.
  let candidate = 0;
  let count = 0;
  for (const x of nums) {
    if (count === 0) candidate = x;
    count += x === candidate ? 1 : -1;
  }
  return candidate;
};

module.exports = { majorityElement };
