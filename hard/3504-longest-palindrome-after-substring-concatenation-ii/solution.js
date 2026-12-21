/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var longestPalindrome = function (s, t) {
  const n = s.length, m = t.length;
  // start[i]: longest palindrome starting at i; end[i]: longest ending at i
  const palBounds = (w) => {
    const L = w.length;
    const start = new Array(L + 1).fill(0);
    const end = new Array(L).fill(0);
    for (let c = 0; c < 2 * L - 1; c++) {
      let lo = c >> 1, hi = (c >> 1) + (c & 1);
      while (lo >= 0 && hi < L && w[lo] === w[hi]) {
        const len = hi - lo + 1;
        if (len > start[lo]) start[lo] = len;
        if (len > end[hi]) end[hi] = len;
        lo--;
        hi++;
      }
    }
    return [start, end];
  };
  const startS = palBounds(s)[0];
  const endT = palBounds(t)[1];
  let best = Math.max(Math.max(...startS), Math.max(...endT));

  // d[i][j]: largest k with s[i - p] === t[j + p] for p < k
  let prev = new Int32Array(m + 1);
  for (let i = 0; i < n; i++) {
    const cur = new Int32Array(m + 1);
    for (let j = m - 1; j >= 0; j--) {
      if (s[i] === t[j]) {
        const k = prev[j + 1] + 1;
        cur[j] = k;
        let extra = startS[i + 1];
        if (j > 0 && endT[j - 1] > extra) extra = endT[j - 1];
        if (2 * k + extra > best) best = 2 * k + extra;
      }
    }
    prev = cur;
  }
  return best;
};

module.exports = { longestPalindrome };
