/**
 * @param {number[]} nums
 * @param {number[][]} requests
 * @return {number}
 */
var maxSumRangeQuery = function (nums, requests) {
  const MOD = 1000000007;
  const n = nums.length;
  // Difference array: how many requests cover each index.
  const diff = new Array(n + 1).fill(0);
  for (const [start, end] of requests) {
    diff[start]++;
    diff[end + 1]--;
  }
  const freq = new Array(n);
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    freq[i] = running;
  }
  // Largest numbers go to the most-requested indexes.
  const sorted = [...nums].sort((a, b) => a - b);
  freq.sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < n; i++) {
    total = (total + sorted[i] * freq[i]) % MOD; // product <= 1e10, exact in a double
  }
  return total;
};

module.exports = { maxSumRangeQuery };
