/**
 * @param {string[]} words
 * @param {string} chars
 * @return {number}
 */
var countCharacters = function (words, chars) {
  const have = new Array(26).fill(0);
  for (const c of chars) have[c.charCodeAt(0) - 97]++;
  let total = 0;
  for (const w of words) {
    const need = new Array(26).fill(0);
    let ok = true;
    for (const c of w) {
      const i = c.charCodeAt(0) - 97;
      if (++need[i] > have[i]) { // this letter is used more often than we own it
        ok = false;
        break;
      }
    }
    if (ok) total += w.length;
  }
  return total;
};

module.exports = { countCharacters };
