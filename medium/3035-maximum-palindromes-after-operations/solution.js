/**
 * @param {string[]} words
 * @return {number}
 */
var maxPalindromesAfterOperations = function (words) {
  const counts = new Array(26).fill(0);
  for (const w of words) for (let i = 0; i < w.length; i++) counts[w.charCodeAt(i) - 97]++;
  let pairs = 0; // mirrored pairs available
  for (const c of counts) pairs += Math.floor(c / 2);
  const lengths = words.map((w) => w.length).sort((a, b) => a - b);
  let made = 0;
  for (const len of lengths) {
    const need = Math.floor(len / 2); // the middle of an odd word can be any leftover letter
    if (need > pairs) break;
    pairs -= need;
    made++;
  }
  return made;
};

module.exports = { maxPalindromesAfterOperations };
