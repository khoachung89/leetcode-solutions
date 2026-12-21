/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
var getLongestSubsequence = function (words, groups) {
  // Take the first word of every run of equal neighbouring groups.
  const result = [];
  for (let i = 0; i < words.length; i++) {
    if (i === 0 || groups[i] !== groups[i - 1]) result.push(words[i]);
  }
  return result;
};

module.exports = { getLongestSubsequence };
