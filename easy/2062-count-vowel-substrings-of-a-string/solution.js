/**
 * @param {string} word
 * @return {number}
 */
var countVowelSubstrings = function (word) {
  const last = { a: -1, e: -1, i: -1, o: -1, u: -1 };
  let lastConsonant = -1;
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (ch in last) {
      last[ch] = i;
      total += Math.max(0, Math.min(last.a, last.e, last.i, last.o, last.u) - lastConsonant);
    } else {
      lastConsonant = i;
    }
  }
  return total;
};

module.exports = { countVowelSubstrings };
