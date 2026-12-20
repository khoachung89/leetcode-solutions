/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minimumScore = function (s, t) {
  const n = s.length, m = t.length;
  // suf[j] = largest start in s such that t[j:] is a subsequence of s[suf[j]:]; -1 if impossible.
  const suf = new Array(m + 1).fill(-1);
  suf[m] = n;
  let j = m - 1;
  for (let i = n - 1; i >= 0; i--) {
    if (j >= 0 && s[i] === t[j]) suf[j--] = i;
  }
  const k = j + 1; // smallest j with t[j:] matchable
  if (k === 0) return 0; // t is already a subsequence of s
  let best = k; // remove t[0..k-1]
  let r = k, pos = 0;
  for (let i = 0; i < m; i++) { // keep prefix t[0..i], matched greedily from the left
    while (pos < n && s[pos] !== t[i]) pos++;
    if (pos === n) break;
    r = Math.max(r, i + 1);
    while (suf[r] <= pos) r++; // suffix must start after the prefix's last match
    best = Math.min(best, r - i - 1); // remove t[i+1 .. r-1]
    pos++;
  }
  return best;
};

module.exports = { minimumScore };
