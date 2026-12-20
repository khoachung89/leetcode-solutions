/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    // Water level is limited by the shorter wall.
    best = Math.max(best, (right - left) * Math.min(height[left], height[right]));
    // Moving the taller wall can never help, so move the shorter one.
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
};

module.exports = { maxArea };
