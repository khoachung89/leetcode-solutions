/**
 * @param {string} s
 * @return {number}
 */
var sumScores = function (s) {
  const n = s.length;
  const z = new Int32Array(n); // z[i] = longest common prefix of s and s.slice(i)
  let left = 0, right = 0; // [left, right) is the rightmost known match of a prefix
  let total = n; // the whole string matches itself; at most ~5e9, exact as a number
  for (let i = 1; i < n; i++) {
    if (i < right) z[i] = Math.min(right - i, z[i - left]); // reuse the mirrored value
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] > right) {
      left = i;
      right = i + z[i];
    }
    total += z[i];
  }
  return total;
};

module.exports = { sumScores };
