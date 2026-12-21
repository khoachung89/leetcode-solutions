/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumTimeToInitialState = function (word, k) {
  const n = word.length;
  let t = 1;
  // After t seconds the original letters word[t*k..] sit at the front, and the
  // letters appended behind them can be anything. So we only need that suffix
  // to be a prefix of word, or nothing of the original to be left.
  while (t * k < n && !word.startsWith(word.slice(t * k))) t++;
  return t;
};

module.exports = { minimumTimeToInitialState };
