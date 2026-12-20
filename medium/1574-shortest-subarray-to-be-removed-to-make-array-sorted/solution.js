/**
 * @param {number[]} arr
 * @return {number}
 */
var findLengthOfShortestSubarray = function (arr) {
  const n = arr.length;
  let left = 0; // arr[0..left] is non-decreasing
  while (left + 1 < n && arr[left] <= arr[left + 1]) left++;
  if (left === n - 1) return 0;
  let right = n - 1; // arr[right..n-1] is non-decreasing
  while (right > 0 && arr[right - 1] <= arr[right]) right--;
  let best = Math.min(n - left - 1, right); // keep only the prefix, or only the suffix
  let j = right;
  for (let i = 0; i <= left; i++) {
    while (j < n && arr[j] < arr[i]) j++;
    best = Math.min(best, j - i - 1); // keep arr[0..i] and arr[j..]
  }
  return best;
};

module.exports = { findLengthOfShortestSubarray };
