/**
 * @param {string} s
 * @return {boolean}
 */
var checkPartitioning = function (s) {
  const n = s.length;
  // pal[i][j]: s[i..j] is a palindrome; fill rows bottom-up so pal[i+1][j-1] is ready
  const pal = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      if (s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1])) pal[i][j] = 1;
    }
  }
  // first part s[0..i-1], middle s[i..j], last s[j+1..n-1]; all non-empty
  for (let i = 1; i < n - 1; i++) {
    if (!pal[0][i - 1]) continue;
    for (let j = i; j < n - 1; j++) {
      if (pal[i][j] && pal[j + 1][n - 1]) return true;
    }
  }
  return false;
};

module.exports = { checkPartitioning };
