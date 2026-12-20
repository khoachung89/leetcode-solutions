/**
 * @param {number[]} nums
 * @return {number}
 */
var numSquarefulPerms = function (nums) {
  nums = [...nums].sort((a, b) => a - b); // equal values side by side, for skipping duplicates
  const n = nums.length;
  const used = new Array(n).fill(false);
  const isSquare = (x) => {
    const r = Math.round(Math.sqrt(x));
    return r * r === x;
  };
  const build = (prev, placed) => {
    if (placed === n) return 1;
    let total = 0;
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      // Among equal values, only the first unused copy may take this slot.
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;
      if (placed > 0 && !isSquare(prev + nums[i])) continue; // prune
      used[i] = true;
      total += build(nums[i], placed + 1);
      used[i] = false;
    }
    return total;
  };
  return build(0, 0);
};

module.exports = { numSquarefulPerms };
