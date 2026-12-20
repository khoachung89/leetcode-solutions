/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMoves = function (nums, k) {
  // q[i] = (position of the i-th one) - i; the window cost is sum |q[j] - median|.
  const q = [];
  for (let pos = 0; pos < nums.length; pos++) {
    if (nums[pos] === 1) q.push(pos - q.length);
  }
  const m = q.length;
  const pre = new Array(m + 1).fill(0);
  for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + q[i];
  let best = Infinity;
  for (let left = 0; left + k <= m; left++) {
    const right = left + k - 1;
    const mid = left + Math.floor(k / 2);
    const med = q[mid];
    let cost = med * (mid - left) - (pre[mid] - pre[left]);
    cost += pre[right + 1] - pre[mid + 1] - med * (right - mid);
    if (cost < best) best = cost;
  }
  return best;
};

module.exports = { minMoves };
