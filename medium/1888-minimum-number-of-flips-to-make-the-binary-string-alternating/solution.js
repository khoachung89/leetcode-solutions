/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function (s) {
  // Every rotation of s is a window of length n in s + s. Slide the window and
  // count mismatches against "0101..." aligned to absolute positions in s + s.
  const n = s.length;
  const t = s + s;
  let best = n;
  let mismatch = 0;
  for (let i = 0; i < 2 * n; i++) {
    if (t.charCodeAt(i) - 48 !== i % 2) mismatch++;
    if (i >= n && t.charCodeAt(i - n) - 48 !== (i - n) % 2) mismatch--; // left the window
    if (i >= n - 1) best = Math.min(best, mismatch, n - mismatch); // either alternating pattern
  }
  return best;
};

module.exports = { minFlips };
