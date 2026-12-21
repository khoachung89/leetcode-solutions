/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var maxProductPair = function (nums, target) {
  const first = new Map();
  nums.forEach((x, i) => {
    if (!first.has(x)) first.set(x, i);
  });
  let best = null;
  let ans = [-1, -1];
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const y = target - x;
    if (x > y && first.has(y) && (best === null || x * y > best)) {
      best = x * y;
      ans = [i, first.get(y)];
    }
  }
  return ans;
};

module.exports = { maxProductPair };
