const MOD = 1000000007;

/**
 * @param {number} n
 * @param {string} s1
 * @param {string} s2
 * @param {string} evil
 * @return {number}
 */
var findGoodStrings = function (n, s1, s2, evil) {
  const m = evil.length;
  // KMP prefix function of evil.
  const pi = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k > 0 && evil[i] !== evil[k]) k = pi[k - 1];
    if (evil[i] === evil[k]) k++;
    pi[i] = k;
  }
  // nxt[j][c]: matched length of evil after reading letter c with j letters matched.
  const nxt = [];
  for (let j = 0; j < m; j++) {
    const row = new Array(26).fill(0);
    for (let c = 0; c < 26; c++) {
      const ch = String.fromCharCode(97 + c);
      let k = j;
      while (k > 0 && evil[k] !== ch) k = pi[k - 1];
      row[c] = evil[k] === ch ? k + 1 : 0;
    }
    nxt.push(row);
  }

  // dp[(j * 2 + tl) * 2 + th]: ways with j letters of evil matched,
  // tl = still equal to s1's prefix, th = still equal to s2's prefix.
  let dp = new Array(m * 4).fill(0);
  dp[3] = 1; // j = 0, tl = 1, th = 1
  for (let i = 0; i < n; i++) {
    const loI = s1.charCodeAt(i) - 97;
    const hiI = s2.charCodeAt(i) - 97;
    const next = new Array(m * 4).fill(0);
    for (let j = 0; j < m; j++) {
      for (let tl = 0; tl < 2; tl++) {
        for (let th = 0; th < 2; th++) {
          const ways = dp[(j * 2 + tl) * 2 + th];
          if (ways === 0) continue;
          const lo = tl ? loI : 0;
          const hi = th ? hiI : 25;
          for (let c = lo; c <= hi; c++) {
            const nj = nxt[j][c];
            if (nj === m) continue; // evil would appear
            const ntl = tl && c === lo ? 1 : 0;
            const nth = th && c === hi ? 1 : 0;
            const idx = (nj * 2 + ntl) * 2 + nth;
            next[idx] = (next[idx] + ways) % MOD;
          }
        }
      }
    }
    dp = next;
  }
  let total = 0;
  for (const v of dp) total = (total + v) % MOD;
  return total;
};

module.exports = { findGoodStrings };
