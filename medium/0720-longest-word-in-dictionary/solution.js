/**
 * @param {string[]} words
 * @return {string}
 */
var longestWord = function (words) {
  // shorter words first, and alphabetical inside one length
  const sorted = [...words].sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
  const built = new Set([""]);
  let best = "";
  for (const word of sorted) {
    if (built.has(word.slice(0, -1))) {
      built.add(word);
      if (word.length > best.length) best = word; // first buildable word of a new length is the smallest
    }
  }
  return best;
};

module.exports = { longestWord };
