/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function (s) {
  const n = s.length;
  const last = new Array(26).fill(-1); // latest index of each letter so far
  let total = 0;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    // s[i] is the first copy of its letter in substrings starting in (last[c], i]
    // and ending anywhere in [i, n).
    total += (i - last[c]) * (n - i);
    last[c] = i;
  }
  return total;
};

module.exports = { appealSum };
