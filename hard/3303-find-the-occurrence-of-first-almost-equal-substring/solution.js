/**
 * @param {string} t
 * @return {number[]}
 */
function zFunction(t) {
  const n = t.length;
  const z = new Array(n).fill(0);
  let l = 0, r = 0;
  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && t[z[i]] === t[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  return z;
}

/**
 * @param {string} s
 * @param {string} pattern
 * @return {number}
 */
var minStartingIndex = function (s, pattern) {
  const n = s.length, m = pattern.length;
  const rev = (x) => x.split("").reverse().join("");
  const z1 = zFunction(pattern + "\u0000" + s); // common prefix of s[i..] and pattern
  const z2 = zFunction(rev(pattern) + "\u0000" + rev(s)); // common suffix, on reversed strings
  for (let i = 0; i + m <= n; i++) {
    const pre = z1[m + 1 + i];
    const suf = z2[m + 1 + (n - i - m)];
    if (pre + suf >= m - 1) return i;
  }
  return -1;
};

module.exports = { minStartingIndex };
