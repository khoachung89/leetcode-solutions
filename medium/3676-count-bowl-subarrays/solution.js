/**
 * @param {number[]} nums
 * @return {number}
 */
var bowlSubarrays = function (nums) {
  const stack = []; // indexes with decreasing values
  let ans = 0;
  for (let r = 0; r < nums.length; r++) {
    // every popped l < r has only smaller values strictly between l and r
    while (stack.length && nums[stack[stack.length - 1]] < nums[r]) {
      const l = stack.pop();
      if (r - l >= 2) ans++;
    }
    // the nearest larger value on the left also sees only smaller values in between
    if (stack.length && r - stack[stack.length - 1] >= 2) ans++;
    stack.push(r);
  }
  return ans;
};

module.exports = { bowlSubarrays };
