/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minIncrementOperations = function (nums, k) {
  // a, b, c = minimum cost so far when the last raised element
  // (to at least k) is at index i-3, i-2, i-1 respectively.
  let a = 0, b = 0, c = 0;
  for (const x of nums) {
    const cur = Math.max(0, k - x) + Math.min(a, b, c); // raise nums[i]
    a = b;
    b = c;
    c = cur;
  }
  // The last raised element must be one of the final three.
  return Math.min(a, b, c);
};

module.exports = { minIncrementOperations };
