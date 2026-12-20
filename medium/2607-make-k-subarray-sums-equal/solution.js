/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var makeSubKSumEqual = function (arr, k) {
  const n = arr.length;
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(n, k);
  let total = 0;
  for (let start = 0; start < g; start++) {
    const group = [];
    for (let i = start; i < n; i += g) group.push(arr[i]);
    group.sort((a, b) => a - b);
    const median = group[group.length >> 1];
    for (const x of group) total += Math.abs(x - median);
  }
  return total;
};

module.exports = { makeSubKSumEqual };
