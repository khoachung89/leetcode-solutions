/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var minOperations = function (nums, queries) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
  const result = [];
  for (const q of queries) {
    let lo = 0, hi = n; // first index with a[i] >= q
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < q) lo = mid + 1;
      else hi = mid;
    }
    const left = q * lo - prefix[lo];
    const right = prefix[n] - prefix[lo] - q * (n - lo);
    result.push(left + right);
  }
  return result;
};

module.exports = { minOperations };
