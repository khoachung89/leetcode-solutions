/**
 * @param {number[]} nums
 * @return {number}
 */
var minAbsoluteDifference = function (nums) {
  let last1 = -1; // latest index of a 1
  let last2 = -1; // latest index of a 2
  let best = -1;
  for (let i = 0; i < nums.length; i++) {
    let other;
    if (nums[i] === 1) {
      last1 = i;
      other = last2;
    } else if (nums[i] === 2) {
      last2 = i;
      other = last1;
    } else continue;
    if (other >= 0 && (best < 0 || i - other < best)) best = i - other;
  }
  return best;
};

module.exports = { minAbsoluteDifference };
