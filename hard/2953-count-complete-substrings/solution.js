/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var countCompleteSubstrings = function (word, k) {
  // Count windows of length m * k (m distinct letters) where every letter
  // that appears does so exactly k times, inside word[lo, hi).
  const countIn = (lo, hi) => {
    const n = hi - lo;
    let res = 0;
    for (let m = 1; m <= 26 && m * k <= n; m++) {
      const size = m * k;
      const freq = new Array(26).fill(0);
      let exact = 0; // letters whose count is exactly k
      for (let r = 0; r < n; r++) {
        let c = word.charCodeAt(lo + r) - 97;
        freq[c]++;
        if (freq[c] === k) exact++;
        else if (freq[c] === k + 1) exact--;
        if (r >= size) {
          c = word.charCodeAt(lo + r - size) - 97;
          freq[c]--;
          if (freq[c] === k) exact++;
          else if (freq[c] === k - 1) exact--;
        }
        if (r >= size - 1 && exact === m) res++;
      }
    }
    return res;
  };

  let total = 0;
  let start = 0;
  for (let i = 1; i <= word.length; i++) {
    if (i === word.length || Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) > 2) {
      total += countIn(start, i);
      start = i;
    }
  }
  return total;
};

module.exports = { countCompleteSubstrings };
