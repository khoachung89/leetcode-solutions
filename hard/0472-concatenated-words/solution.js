const canBuild = (word, known) => {
  if (known.size === 0) return false;
  const n = word.length;
  const ok = new Array(n + 1).fill(false); // ok[i]: word.slice(0, i) splits into known words
  ok[0] = true;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (ok[j] && known.has(word.slice(j, i))) {
        ok[i] = true;
        break;
      }
    }
  }
  return ok[n];
};

/**
 * @param {string[]} words
 * @return {string[]}
 */
var findAllConcatenatedWordsInADict = function (words) {
  // Short to long: a concatenated word is built only from strictly shorter words.
  const sorted = [...words].sort((a, b) => a.length - b.length);
  const known = new Set();
  const result = [];
  for (const word of sorted) {
    if (word.length > 0 && canBuild(word, known)) result.push(word);
    known.add(word);
  }
  return result;
};

module.exports = { findAllConcatenatedWordsInADict };
