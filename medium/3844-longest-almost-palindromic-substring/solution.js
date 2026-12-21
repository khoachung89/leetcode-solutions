/**
 * @param {string} s
 * @return {number}
 */
var almostPalindromic = function (s) {
  const n = s.length;
  // expand while the ends match; returns the first mismatching pair [l, r]
  const expand = (l, r) => {
    while (l >= 0 && r < n && s[l] === s[r]) {
      l--;
      r++;
    }
    return [l, r];
  };
  let best = 0;
  for (let c = 0; c < 2 * n - 1; c++) {
    const [l, r] = expand(c >> 1, (c + 1) >> 1);
    if (l < 0 && r >= n) {
      best = Math.max(best, n); // whole string is a palindrome
      continue;
    }
    if (l >= 0) {
      const [l2, r2] = expand(l - 1, r); // remove s[l]
      best = Math.max(best, r2 - l2 - 1);
    }
    if (r < n) {
      const [l2, r2] = expand(l, r + 1); // remove s[r]
      best = Math.max(best, r2 - l2 - 1);
    }
  }
  return best;
};

module.exports = { almostPalindromic };
