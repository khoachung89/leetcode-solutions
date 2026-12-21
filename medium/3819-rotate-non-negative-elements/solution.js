/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var rotateElements = function (nums, k) {
  const vals = nums.filter((x) => x >= 0);
  const res = nums.slice();
  if (vals.length === 0) return res;
  const s = k % vals.length;
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= 0) res[i] = vals[(s + j++) % vals.length];
  }
  return res;
};

module.exports = { rotateElements };
