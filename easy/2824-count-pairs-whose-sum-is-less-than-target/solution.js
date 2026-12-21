/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countPairs = function (nums, target) {
  const a = [...nums].sort((x, y) => x - y);
  let lo = 0;
  let hi = a.length - 1;
  let count = 0;
  while (lo < hi) {
    if (a[lo] + a[hi] < target) {
      // a[lo] pairs with every index in lo+1..hi.
      count += hi - lo;
      lo++;
    } else {
      hi--;
    }
  }
  return count;
};

module.exports = { countPairs };
