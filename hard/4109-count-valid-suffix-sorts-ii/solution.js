/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number[]}
 */
var countSuffix = function (nums, target) {
  const n = nums.length, m = target.length, tot = n + 1 + m;
  const s = new Int32Array(tot);
  for (let i = 0; i < n; i++) s[i] = nums[i];
  s[n] = -1;
  for (let j = 0; j < m; j++) s[n + 1 + j] = target[j];
  const z = new Int32Array(tot);
  let l = 0, r = 0;
  for (let i = 1; i < tot; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < tot && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  const runStart = new Int32Array(m);
  for (let j = 1; j < m; j++) runStart[j] = target[j - 1] >= target[j] ? runStart[j - 1] : j;
  const diff = new Map();
  for (const v of nums) diff.set(v, (diff.get(v) || 0) + 1);
  let bad = diff.size;
  const add = (v, d) => {
    const old = diff.get(v) || 0, now = old + d;
    diff.set(v, now);
    if (old === 0) bad++;
    else if (now === 0) bad--;
  };
  for (let j = 0; j < n; j++) add(target[j], -1);
  const ans = new Array(m - n + 1).fill(0);
  for (let k = 0; k <= m - n; k++) {
    if (k > 0) { add(target[k - 1], 1); add(target[k + n - 1], -1); }
    if (bad === 0) {
      const hi = Math.min(z[n + 1 + k], n - 1);
      const lo = Math.max(runStart[k + n - 1], k) - k;
      ans[k] = Math.max(0, hi - lo + 1);
    }
  }
  return ans;
};

module.exports = { countSuffix };
