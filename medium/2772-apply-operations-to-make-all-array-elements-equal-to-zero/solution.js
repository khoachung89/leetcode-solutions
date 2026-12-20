/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkArray = function (nums, k) {
  const n = nums.length;
  const diff = new Array(n + 1).fill(0); // where active subtractions stop
  let active = 0; // total subtracted from the current index so far
  for (let i = 0; i < n; i++) {
    active += diff[i];
    const need = nums[i] - active;
    if (need < 0) return false;
    if (need > 0) {
      if (i + k > n) return false;
      active += need; // start `need` windows at i
      diff[i + k] -= need;
    }
  }
  return true;
};

module.exports = { checkArray };
