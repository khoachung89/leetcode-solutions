/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var shortestSubarray = function (nums, k) {
  const n = nums.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  let best = n + 1;
  const dq = new Int32Array(n + 1); // start indices with strictly increasing prefix values
  let head = 0, tail = 0;
  for (let j = 0; j <= n; j++) {
    // Any start whose window already reaches k is done: later ends only give longer windows.
    while (head < tail && prefix[j] - prefix[dq[head]] >= k) {
      best = Math.min(best, j - dq[head]);
      head++;
    }
    // A start with a prefix >= prefix[j] is worse than j itself (larger and earlier).
    while (head < tail && prefix[dq[tail - 1]] >= prefix[j]) tail--;
    dq[tail++] = j;
  }
  return best <= n ? best : -1;
};

module.exports = { shortestSubarray };
