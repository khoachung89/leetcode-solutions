/**
 * @param {string} s
 * @return {string}
 */
var longestDupSubstring = function (s) {
  const n = s.length;
  const MOD = 1000000007;
  const BASE = 26; // small base: every product stays below 2^53
  const codes = new Array(n);
  for (let i = 0; i < n; i++) codes[i] = s.charCodeAt(i) - 97;

  // Start of some substring of this length that occurs twice, or -1.
  const find = (len) => {
    let h = 0;
    let high = 1; // BASE^len % MOD: weight of the char leaving the window
    for (let i = 0; i < len; i++) {
      h = (h * BASE + codes[i]) % MOD;
      high = (high * BASE) % MOD;
    }
    const seen = new Map([[h, [0]]]);
    for (let start = 1; start + len <= n; start++) {
      h = (h * BASE + codes[start + len - 1] - ((codes[start - 1] * high) % MOD) + MOD) % MOD;
      const bucket = seen.get(h);
      if (bucket === undefined) {
        seen.set(h, [start]);
        continue;
      }
      const window = s.substring(start, start + len);
      for (const prev of bucket) {
        // same hash: confirm with a real comparison
        if (s.substring(prev, prev + len) === window) return start;
      }
      bucket.push(start);
    }
    return -1;
  };

  let lo = 1, hi = n - 1; // binary search the largest length that has a duplicate
  let bestStart = 0, bestLen = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const start = find(mid);
    if (start >= 0) {
      bestStart = start;
      bestLen = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return s.substring(bestStart, bestStart + bestLen);
};

module.exports = { longestDupSubstring };
