/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function (s) {
  const n = s.length;
  let ones = 0;
  for (const ch of s) if (ch === "1") ones++;
  const zeros = n - ones;
  // prefix balance (ones minus zeros); positions[v + n] = indexes with balance v, increasing
  const positions = Array.from({ length: 2 * n + 1 }, () => []);
  const pref = new Array(n + 1);
  pref[0] = 0;
  positions[n].push(0);
  for (let i = 1; i <= n; i++) {
    pref[i] = pref[i - 1] + (s[i - 1] === "1" ? 1 : -1);
    positions[pref[i] + n].push(i);
  }

  // smallest l < r with pref[l] == target and r - l <= maxLen, or -1
  const earliest = (target, r, maxLen) => {
    const idx = target + n;
    if (idx < 0 || idx > 2 * n) return -1;
    const list = positions[idx];
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < r - maxLen) lo = mid + 1;
      else hi = mid;
    }
    return lo < list.length && list[lo] < r ? list[lo] : -1;
  };

  let best = 0;
  for (let r = 1; r <= n; r++) {
    // already balanced
    let l = earliest(pref[r], r, n);
    if (l >= 0) best = Math.max(best, r - l);
    // one extra '1': swap it with a '0' outside, needs length <= 2 * zeros
    l = earliest(pref[r] - 2, r, 2 * zeros);
    if (l >= 0) best = Math.max(best, r - l);
    // one extra '0': swap it with a '1' outside, needs length <= 2 * ones
    l = earliest(pref[r] + 2, r, 2 * ones);
    if (l >= 0) best = Math.max(best, r - l);
  }
  return best;
};

module.exports = { longestBalanced };
