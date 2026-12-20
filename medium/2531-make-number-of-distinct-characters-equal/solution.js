/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var isItPossible = function (word1, word2) {
  const c1 = new Array(26).fill(0);
  const c2 = new Array(26).fill(0);
  for (const ch of word1) c1[ch.charCodeAt(0) - 97]++;
  for (const ch of word2) c2[ch.charCodeAt(0) - 97]++;
  const d1 = c1.filter((v) => v > 0).length;
  const d2 = c2.filter((v) => v > 0).length;
  for (let a = 0; a < 26; a++) {
    if (!c1[a]) continue;
    for (let b = 0; b < 26; b++) {
      if (!c2[b]) continue;
      if (a === b) {
        // swapping equal letters changes nothing
        if (d1 === d2) return true;
        continue;
      }
      // word1 gives a and gets b; word2 gives b and gets a
      const n1 = d1 - (c1[a] === 1 ? 1 : 0) + (c1[b] === 0 ? 1 : 0);
      const n2 = d2 - (c2[b] === 1 ? 1 : 0) + (c2[a] === 0 ? 1 : 0);
      if (n1 === n2) return true;
    }
  }
  return false;
};

module.exports = { isItPossible };
