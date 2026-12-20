/**
 * @param {number[]} nums
 * @param {number} key
 * @return {number}
 */
var mostFrequent = function (nums, key) {
  const count = new Map(); // target -> times it directly follows key
  let best = -1;
  let bestCount = 0;
  for (let i = 0; i + 1 < nums.length; i++) {
    if (nums[i] !== key) continue;
    const t = nums[i + 1];
    const c = (count.get(t) || 0) + 1;
    count.set(t, c);
    if (c > bestCount) {
      best = t;
      bestCount = c;
    }
  }
  return best;
};

module.exports = { mostFrequent };
