/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var smallestBeautifulString = function (s, k) {
  const a = Array.from(s, (ch) => ch.charCodeAt(0) - 97);
  const n = a.length;
  // no palindrome of length 2 or 3 may end at position i
  const ok = (i, c) => (i < 1 || a[i - 1] !== c) && (i < 2 || a[i - 2] !== c);
  for (let i = n - 1; i >= 0; i--) {
    for (let c = a[i] + 1; c < k; c++) {
      if (!ok(i, c)) continue;
      a[i] = c;
      // refill the tail with the smallest letters that keep it beautiful
      for (let j = i + 1; j < n; j++) {
        for (let d = 0; d < k; d++) {
          if (ok(j, d)) {
            a[j] = d;
            break;
          }
        }
      }
      return a.map((x) => String.fromCharCode(97 + x)).join("");
    }
  }
  return "";
};

module.exports = { smallestBeautifulString };
