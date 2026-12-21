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
  const dq = new Int32Array(n + 1);

  // Best single subarray with length in [l, r] (deque of prefix minima).
  let bestOne = -Infinity;
  let head = 0, tail = 0;
  for (let i = l; i <= n; i++) {
    const t = i - l;
    while (tail > head && P[dq[tail - 1]] >= P[t]) tail--;
    dq[tail++] = t;
    while (dq[head] < i - r) head++;
    bestOne = Math.max(bestOne, P[i] - P[dq[head]]);
  }
  if (bestOne <= 0) return bestOne;

  const val = new Array(n + 1).fill(0);
  const cnt = new Array(n + 1).fill(0);
  // Max of (sum - lam * count) over any set of subarrays; ties -> fewer subarrays.
  const run = (lam) => {
    head = 0; tail = 0;
    for (let i = 1; i <= n; i++) {
      val[i] = val[i - 1]; cnt[i] = cnt[i - 1];
      const t = i - l;
      if (t >= 0) {
        const key = val[t] - P[t], c = cnt[t];
        while (tail > head) {
          const b = dq[tail - 1], kb = val[b] - P[b];
          if (kb < key || (kb === key && cnt[b] >= c)) tail--;
          else break;
        }
        dq[tail++] = t;
      }
      while (tail > head && dq[head] < i - r) head++;
      if (tail > head) {
        const b = dq[head];
        const v = val[b] - P[b] + P[i] - lam, c = cnt[b] + 1;
        if (v > val[i] || (v === val[i] && c < cnt[i])) { val[i] = v; cnt[i] = c; }
      }
    }
    return cnt[n];
  };

  if (run(0) <= m) return val[n];
  let lo = 0, hi = bestOne; // with lam = bestOne no subarray gains anything
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (run(mid) <= m) hi = mid;
    else lo = mid + 1;
  }
  run(lo);
  return val[n] + lo * m;
};

module.exports = { maximumSum };
