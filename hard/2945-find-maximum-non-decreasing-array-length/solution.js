/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumLength = function (nums) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  // f[i]: most pieces for the prefix of length i; last[i]: the smallest
  // possible last piece sum among splits that reach f[i].
  const f = new Array(n + 1).fill(0);
  const last = new Array(n + 1).fill(0);
  // Split point j can be extended by nums[j..i) when pre[j] + last[j] <= pre[i].
  // Keep candidates whose key pre[j] + last[j] strictly increases.
  const q = new Array(n + 1).fill(0);
  let head = 0, tail = 1; // q[0] = 0
  for (let i = 1; i <= n; i++) {
    while (tail - head > 1 && pre[q[head + 1]] + last[q[head + 1]] <= pre[i]) head++;
    const j = q[head];
    f[i] = f[j] + 1;
    last[i] = pre[i] - pre[j];
    const key = pre[i] + last[i];
    while (tail > head && pre[q[tail - 1]] + last[q[tail - 1]] >= key) tail--;
    q[tail++] = i;
  }
  return f[n];
};

module.exports = { findMaximumLength };
