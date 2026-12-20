/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function (n) {
  // i and i >> 1 share every bit except the lowest one.
  const ans = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
  return ans;
};

module.exports = { countBits };
