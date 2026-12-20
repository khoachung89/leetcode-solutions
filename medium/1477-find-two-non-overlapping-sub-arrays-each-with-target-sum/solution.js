/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var minSumOfLengths = function (arr, target) {
  const n = arr.length;
  const best = new Array(n).fill(Infinity); // best[i]: shortest window with sum target ending at or before i
  let ans = Infinity;
  let left = 0;
  let total = 0;
  for (let right = 0; right < n; right++) {
    total += arr[right];
    while (total > target) {
      // all values are positive, so shrinking only lowers the sum
      total -= arr[left++];
    }
    let cur = Infinity;
    if (total === target) {
      cur = right - left + 1;
      if (left > 0 && best[left - 1] < Infinity) {
        ans = Math.min(ans, cur + best[left - 1]); // pair with the best window that ends before left
      }
    }
    best[right] = Math.min(right ? best[right - 1] : Infinity, cur);
  }
  return ans === Infinity ? -1 : ans;
};

module.exports = { minSumOfLengths };
