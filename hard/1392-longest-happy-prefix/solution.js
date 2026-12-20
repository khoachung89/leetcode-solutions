/**
 * @param {string} s
 * @return {string}
 */
var longestPrefix = function (s) {
  const n = s.length;
  // pi[i]: length of the longest proper prefix of s[0..i] that is also its suffix.
  const pi = new Int32Array(n);
  let k = 0;
  for (let i = 1; i < n; i++) {
    while (k > 0 && s[i] !== s[k]) k = pi[k - 1]; // next shorter border
    if (s[i] === s[k]) k++;
    pi[i] = k;
  }
  return s.slice(0, pi[n - 1]);
};

module.exports = { longestPrefix };
