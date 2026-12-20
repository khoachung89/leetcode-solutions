/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var largestMerge = function (word1, word2) {
  let i = 0, j = 0;
  const out = [];
  while (i < word1.length && j < word2.length) {
    // compare the whole remaining suffixes, not just the first letters
    if (word1.slice(i) > word2.slice(j)) out.push(word1[i++]);
    else out.push(word2[j++]);
  }
  return out.join("") + word1.slice(i) + word2.slice(j);
};

module.exports = { largestMerge };
