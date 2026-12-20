/**
 * @param {number[]} arr
 * @return {boolean}
 */
var validMountainArray = function (arr) {
  const n = arr.length;
  let i = 0;
  while (i + 1 < n && arr[i] < arr[i + 1]) i++; // climb while strictly increasing
  if (i === 0 || i === n - 1) return false; // no way up, or no way down
  while (i + 1 < n && arr[i] > arr[i + 1]) i++; // descend while strictly decreasing
  return i === n - 1;
};

module.exports = { validMountainArray };
