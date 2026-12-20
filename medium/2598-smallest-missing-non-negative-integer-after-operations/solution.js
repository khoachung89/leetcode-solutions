/**
 * @param {number[]} nums
 * @param {number} value
 * @return {number}
 */
var findSmallestInteger = function (nums, value) {
  const count = new Array(value).fill(0);
  for (const x of nums) count[((x % value) + value) % value]++;
  let m = 0;
  while (count[m % value] > 0) {
    count[m % value]--;
    m++;
  }
  return m;
};

module.exports = { findSmallestInteger };
