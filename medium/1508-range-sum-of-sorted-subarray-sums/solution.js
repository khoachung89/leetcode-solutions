/**
 * @param {number[]} nums
 * @param {number} n
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var rangeSum = function (nums, n, left, right) {
  const MOD = 1000000007;
  // Every total stays below 2^53 (at most about 5 * 10^10), so plain numbers are exact.
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
  const PP = new Array(n + 2).fill(0);
  for (let i = 0; i <= n; i++) PP[i + 1] = PP[i] + P[i];

  const countAndSum = (limit) => {
    let cnt = 0, total = 0, i = 0;
    for (let j = 0; j < n; j++) {
      while (P[j + 1] - P[i] > limit) i++;
      const k = j - i + 1;
      cnt += k;
      total += k * P[j + 1] - (PP[j + 1] - PP[i]);
    }
    return [cnt, total];
  };

  const smallestSum = (k) => {
    if (k === 0) return 0;
    let lo = Math.min(...nums), hi = P[n];
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (countAndSum(mid)[0] >= k) hi = mid;
      else lo = mid + 1;
    }
    const [cnt, total] = countAndSum(lo);
    return total - (cnt - k) * lo;
  };

  return (smallestSum(right) - smallestSum(left - 1)) % MOD;
};

module.exports = { rangeSum };
