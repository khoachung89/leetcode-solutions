/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxPalindromes = function (s, k) {
  const isPal = (lo, hi) => {
    // s[lo..hi] inclusive
    while (lo < hi) if (s[lo++] !== s[hi--]) return false;
    return true;
  };
  // Any palindrome of length >= k contains, around the same centre, one of
  // length k or k + 1 that ends no later. So only those two lengths matter,
  // and greedily taking the piece that ends first is optimal.
  const n = s.length;
  let count = 0;
  let i = 0;
  while (i + k <= n) {
    if (isPal(i, i + k - 1)) {
      count++;
      i += k;
    } else if (i + k + 1 <= n && isPal(i, i + k)) {
      count++;
      i += k + 1;
    } else {
      i++;
    }
  }
  return count;
};

module.exports = { maxPalindromes };
