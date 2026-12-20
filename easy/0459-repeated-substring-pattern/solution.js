/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function (s) {
  const n = s.length;
  // KMP prefix function: pi[i] = length of the longest proper prefix of s[0..i]
  // that is also a suffix of it.
  const pi = new Array(n).fill(0);
  for (let i = 1; i < n; i++) {
    let k = pi[i - 1];
    while (k > 0 && s[i] !== s[k]) k = pi[k - 1];
    if (s[i] === s[k]) k++;
    pi[i] = k;
  }
  // The smallest period of s is n - pi[n - 1]; s is a repetition iff that period divides n.
  const border = pi[n - 1];
  return border > 0 && n % (n - border) === 0;
};

module.exports = { repeatedSubstringPattern };
