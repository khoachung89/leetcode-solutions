/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumTimeToInitialState = function (word, k) {
  const n = word.length;
  // z[i] = length of the longest common prefix of word and word.slice(i)
  const z = new Int32Array(n);
  let l = 0, r = 0;
  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && word[z[i]] === word[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  let t = 1;
  while (t * k < n) {
    const i = t * k;
    if (z[i] === n - i) return t; // the kept suffix is a prefix of word
    t++;
  }
  return t;
};

module.exports = { minimumTimeToInitialState };
