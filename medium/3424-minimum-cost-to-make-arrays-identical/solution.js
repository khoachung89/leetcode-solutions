/**
 * @param {number[]} arr
 * @param {number[]} brr
 * @param {number} k
 * @return {number}
 */
var minCost = function (arr, brr, k) {
  // Without rearranging: fix each position directly.
  let direct = 0;
  for (let i = 0; i < arr.length; i++) direct += Math.abs(arr[i] - brr[i]);
  // One rearrangement (cost k) can produce any order, so pair sorted values.
  const a = [...arr].sort((x, y) => x - y);
  const b = [...brr].sort((x, y) => x - y);
  let matched = 0;
  for (let i = 0; i < a.length; i++) matched += Math.abs(a[i] - b[i]);
  return Math.min(direct, k + matched);
};

module.exports = { minCost };
