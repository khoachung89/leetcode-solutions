/**
 * @param {number[]} nums
 * @return {number}
 */
var jump = function (nums) {
  let jumps = 0;
  let currentEnd = 0; // farthest index reachable with `jumps` jumps
  let farthest = 0; // farthest index reachable with `jumps + 1` jumps
  for (let i = 0; i < nums.length - 1; i++) {
    // no jump is needed from the last index
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      // this window is used up: take one more jump
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
};

module.exports = { jump };
