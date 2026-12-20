/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {string}
 */
var findLongestWord = function (s, dictionary) {
  const fits = (word) => {
    let i = 0; // next letter of word to match
    for (const ch of s) if (i < word.length && word[i] === ch) i++;
    return i === word.length;
  };
  let best = "";
  for (const word of dictionary) {
    // Only test words that would beat the current best: longer, or same length and smaller.
    if (word.length > best.length || (word.length === best.length && word < best)) {
      if (fits(word)) best = word;
    }
  }
  return best;
};

module.exports = { findLongestWord };
