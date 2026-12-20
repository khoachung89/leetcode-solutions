/**
 * @param {number[]} nums
 * @param {number} space
 * @return {number}
 */
var destroyTargets = function (nums, space) {
  const count = new Map(); // remainder -> how many targets share it
  for (const x of nums) count.set(x % space, (count.get(x % space) || 0) + 1);
  let bestCount = 0, ans = Infinity;
  for (const x of nums) {
    const c = count.get(x % space);
    if (c > bestCount || (c === bestCount && x < ans)) {
      bestCount = c;
      ans = x;
    }
  }
  return ans;
};

module.exports = { destroyTargets };
