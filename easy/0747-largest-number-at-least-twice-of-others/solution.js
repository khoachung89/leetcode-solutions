/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function (nums) {
  let best = -1, second = -1, idx = -1;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (x > best) {
      second = best;
      best = x;
      idx = i;
    } else if (x > second) {
      second = x;
    }
  }
  return best >= 2 * second ? idx : -1;
};

module.exports = { dominantIndex };
