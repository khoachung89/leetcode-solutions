/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} mul
 * @return {number}
 */
var maxSum = function (nums, k, mul) {
  const sorted = [...nums].sort((a, b) => b - a);
  let total = 0; // at most about 1e15, exact in a double
  // the j-th processed element can be scaled by max(1, mul - j); pair big with big
  for (let j = 0; j < k; j++) total += sorted[j] * Math.max(1, mul - j);
  return total;
};

module.exports = { maxSum };
