/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var maximumSum = function (nums, m, l, r) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];

  // Best single subarray with length in [l, r] (deque of prefix minima).
  let bestOne = -Infinity;
  const dq = new Int32Array(n + 1);
  let head = 0, tail = 0;
  for (let i = l; i <= n; i++) {
    const t = i - l;
    while (tail > head && P[dq[tail - 1]] >= P[t]) tail--;
    dq[tail++] = t;
    while (dq[head] < i - r) head++;
    bestOne = Math.max(bestOne, P[i] - P[dq[head]]);
  }
  if (bestOne <= 0) return bestOne; // more subarrays can only lower the sum

  // prev[i] = best total using at most j - 1 subarrays inside nums[0..i)
  let prev = new Array(n + 1).fill(0);
  for (let layer = 0; layer < m; layer++) {
    const cur = new Array(n + 1).fill(0);
    head = 0; tail = 0;
    for (let i = 1; i <= n; i++) {
      cur[i] = cur[i - 1];
      const t = i - l;
      if (t >= 0) {
        const key = prev[t] - P[t];
        while (tail > head && prev[dq[tail - 1]] - P[dq[tail - 1]] <= key) tail--;
        dq[tail++] = t;
      }
      while (tail > head && dq[head] < i - r) head++;
      if (tail > head) cur[i] = Math.max(cur[i], prev[dq[head]] - P[dq[head]] + P[i]);
    }
    prev = cur;
  }
  return prev[n];
};

module.exports = { maximumSum };
