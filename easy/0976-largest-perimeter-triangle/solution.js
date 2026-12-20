/**
 * @param {number[]} nums
 * @return {number}
 */
var largestPerimeter = function (nums) {
  const a = nums.slice().sort((x, y) => y - x);
  // For the largest side a[i], the best partners are the next two largest.
  for (let i = 0; i + 2 < a.length; i++) {
    if (a[i + 1] + a[i + 2] > a[i]) return a[i] + a[i + 1] + a[i + 2];
  }
  return 0;
};

module.exports = { largestPerimeter };
