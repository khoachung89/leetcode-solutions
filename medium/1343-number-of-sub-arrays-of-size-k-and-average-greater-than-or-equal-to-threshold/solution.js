/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
var numOfSubarrays = function (arr, k, threshold) {
  const target = k * threshold; // average >= threshold  <=>  sum >= k * threshold
  let window = 0;
  for (let i = 0; i < k; i++) window += arr[i];
  let count = window >= target ? 1 : 0;
  for (let i = k; i < arr.length; i++) {
    window += arr[i] - arr[i - k]; // slide: add the new item, drop the oldest
    if (window >= target) count++;
  }
  return count;
};

module.exports = { numOfSubarrays };
