/**
 * @param {string} word1
 * @param {string} word2
 * @return {number[]}
 */
var validSequence = function (word1, word2) {
  const n = word1.length, m = word2.length;
  // suf[i] = length of the longest suffix of word2 that is a
  // subsequence of word1[i..] (greedy matching from the right)
  const suf = new Int32Array(n + 1);
  let j = m - 1;
  for (let i = n - 1; i >= 0; i--) {
    if (j >= 0 && word1[i] === word2[j]) j--;
    suf[i] = m - 1 - j;
  }

  const result = [];
  let used = false; // has the one allowed mismatch been spent?
  j = 0;
  for (let i = 0; i < n && j < m; i++) {
    if (word1[i] === word2[j]) {
      result.push(i);
      j++;
    } else if (!used && suf[i + 1] >= m - j - 1) {
      // change word1[i]; the rest of word2 still fits after i
      result.push(i);
      used = true;
      j++;
    }
  }
  return j === m ? result : [];
};

module.exports = { validSequence };
