/**
 * @param {number[]} nums
 * @return {number}
 */
var maxEqualAdjacentPairs = function (nums) {
  let base = 0;
  let most = 0;
  const pairs = new Map();
  for (let i = 0; i + 1 < nums.length; i++) {
    const a = nums[i];
    const b = nums[i + 1];
    if (a === b) {
      base++;
    } else {
      const key = a < b ? `${a},${b}` : `${b},${a}`;
      const c = (pairs.get(key) || 0) + 1;
      pairs.set(key, c);
      if (c > most) most = c;
    }
  }
  return base + most;
};

module.exports = { maxEqualAdjacentPairs };
