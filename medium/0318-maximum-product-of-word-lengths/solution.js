/**
 * @param {string[]} words
 * @return {number}
 */
var maxProduct = function (words) {
  // One 26-bit mask per word: bit k is set when the word contains letter k.
  const masks = words.map((w) => {
    let m = 0;
    for (let k = 0; k < w.length; k++) m |= 1 << (w.charCodeAt(k) - 97);
    return m;
  });

  let best = 0;
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if ((masks[i] & masks[j]) === 0) best = Math.max(best, words[i].length * words[j].length); // no common letter
    }
  }
  return best;
};

module.exports = { maxProduct };
