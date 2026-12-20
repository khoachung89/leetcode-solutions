/**
 * @param {number[]} arr
 * @return {number[]}
 */
var prevPermOpt1 = function (arr) {
  const n = arr.length;
  // The rightmost descent arr[i] > arr[i + 1]: changing position i is the
  // smallest step down, since everything after it is non-decreasing.
  let i = n - 2;
  while (i >= 0 && arr[i] <= arr[i + 1]) i--;
  if (i < 0) return arr; // already the smallest permutation
  // Largest value after i that is smaller than arr[i], then its leftmost copy.
  let j = n - 1;
  while (arr[j] >= arr[i]) j--;
  while (arr[j - 1] === arr[j]) j--;
  [arr[i], arr[j]] = [arr[j], arr[i]];
  return arr;
};

module.exports = { prevPermOpt1 };
