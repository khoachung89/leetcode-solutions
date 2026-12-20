/**
 * @param {string} s
 * @return {number}
 */
var deleteString = function (s) {
  const n = s.length;
  let allSame = true;
  for (let i = 1; i < n; i++) if (s[i] !== s[0]) { allSame = false; break; }
  if (allSame) return n;
  // nxt[j] = lcp of suffixes i+1 and j; cur = row for suffix i.
  let nxt = new Int32Array(n + 1);
  let cur = new Int32Array(n + 1);
  const dp = new Int32Array(n + 1).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    cur.fill(0);
    let best = 1;
    for (let j = n - 1; j > i; j--) {
      if (s.charCodeAt(j) === s.charCodeAt(i)) {
        const l = nxt[j + 1] + 1;
        cur[j] = l;
        if (l >= j - i && dp[j] + 1 > best) best = dp[j] + 1;
      }
    }
    dp[i] = best;
    [nxt, cur] = [cur, nxt];
  }
  return dp[0];
};

module.exports = { deleteString };
