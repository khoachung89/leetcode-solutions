/**
 * @param {string} word
 * @return {number}
 */
var longestBeautifulSubstring = function (word) {
  let best = 0;
  let length = 1; // current non-decreasing run
  let distinct = 1; // vowel kinds in that run
  for (let i = 1; i < word.length; i++) {
    if (word[i] >= word[i - 1]) {
      length++;
      if (word[i] > word[i - 1]) distinct++;
    } else {
      length = 1;
      distinct = 1;
    }
    if (distinct === 5) best = Math.max(best, length);
  }
  return best;
};

module.exports = { longestBeautifulSubstring };
