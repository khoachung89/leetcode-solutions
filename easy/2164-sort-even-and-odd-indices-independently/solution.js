/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortEvenOdd = function (nums) {
  const even = [], odd = [];
  nums.forEach((x, i) => (i % 2 === 0 ? even : odd).push(x));
  even.sort((a, b) => a - b); // even indices: ascending
  odd.sort((a, b) => b - a); // odd indices: descending
  return nums.map((_, i) => (i % 2 === 0 ? even[i >> 1] : odd[i >> 1]));
};

module.exports = { sortEvenOdd };
