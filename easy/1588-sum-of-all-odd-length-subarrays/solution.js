/**
 * @param {number[]} arr
 * @return {number}
 */
var sumOddLengthSubarrays = function (arr) {
  const n = arr.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    // (i + 1) choices of start, (n - i) of end; about half give an odd length.
    const subarrays = (i + 1) * (n - i);
    total += arr[i] * Math.floor((subarrays + 1) / 2);
  }
  return total;
};

module.exports = { sumOddLengthSubarrays };
