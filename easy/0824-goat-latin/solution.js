/**
 * @param {string} sentence
 * @return {string}
 */
var toGoatLatin = function (sentence) {
  const vowels = new Set("aeiouAEIOU");
  return sentence
    .split(" ")
    .map((word, i) => {
      if (!vowels.has(word[0])) word = word.slice(1) + word[0]; // move the consonant
      return word + "ma" + "a".repeat(i + 1); // word i (1-based) gets i a's
    })
    .join(" ");
};

module.exports = { toGoatLatin };
