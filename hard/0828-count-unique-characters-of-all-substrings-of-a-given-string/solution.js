/**
 * @param {string} s
 * @return {number}
 */
var uniqueLetterString = function (s) {
  const n = s.length;
  // For each letter: the two most recent positions where it appeared (-1 = none).
  const prev2 = new Array(26).fill(-1);
  const prev1 = new Array(26).fill(-1);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 65;
    if (prev1[c] !== -1) {
      // The occurrence at prev1[c] is unique in substrings that start after
      // prev2[c] and end before i.
      total += (prev1[c] - prev2[c]) * (i - prev1[c]);
    }
    prev2[c] = prev1[c];
    prev1[c] = i;
  }
  for (let c = 0; c < 26; c++) {
    if (prev1[c] !== -1) total += (prev1[c] - prev2[c]) * (n - prev1[c]);
  }
  return total;
};

module.exports = { uniqueLetterString };
