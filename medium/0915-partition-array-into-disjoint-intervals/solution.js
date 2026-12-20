/**
 * @param {number[]} nums
 * @return {number}
 */
var partitionDisjoint = function (nums) {
  let leftMax = nums[0]; // max of the current left part
  let seenMax = nums[0]; // max of everything seen so far
  let length = 1;
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    seenMax = Math.max(seenMax, x);
    if (x < leftMax) {
      length = i + 1;
      leftMax = seenMax;
    }
  }
  return length;
};

module.exports = { partitionDisjoint };
