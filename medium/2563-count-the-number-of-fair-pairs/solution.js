/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countFairPairs = function (nums, lower, upper) {
  const a = nums.slice().sort((x, y) => x - y);
  const atMost = (limit) => {
    // Pairs i < j with a[i] + a[j] <= limit, by two pointers on the sorted array.
    let count = 0, i = 0, j = a.length - 1;
    while (i < j) {
      if (a[i] + a[j] <= limit) {
        count += j - i; // a[i] pairs with every index in (i, j]
        i++;
      } else j--;
    }
    return count;
  };
  return atMost(upper) - atMost(lower - 1);
};

module.exports = { countFairPairs };
