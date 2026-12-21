/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var validSubstringCount = function (word1, word2) {
  const need = new Int32Array(26);
  for (let i = 0; i < word2.length; i++) need[word2.charCodeAt(i) - 97]++;
  let missing = word2.length; // letters of word2 not yet covered by the window
  const n = word1.length;
  let result = 0;
  let right = 0; // window is word1[left, right)
  for (let left = 0; left < n; left++) {
    while (right < n && missing > 0) {
      const c = word1.charCodeAt(right) - 97;
      if (need[c] > 0) missing--;
      need[c]--;
      right++;
    }
    if (missing > 0) break; // no window starting here (or later) covers word2
    result += n - right + 1; // any end from right-1 to n-1 works
    const c = word1.charCodeAt(left) - 97;
    need[c]++;
    if (need[c] > 0) missing++;
  }
  return result;
};

module.exports = { validSubstringCount };
