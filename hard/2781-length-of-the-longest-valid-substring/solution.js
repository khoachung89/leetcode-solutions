/**
 * @param {string} word
 * @param {string[]} forbidden
 * @return {number}
 */
var longestValidSubstring = function (word, forbidden) {
  const banned = new Set(forbidden);
  let maxLen = 0;
  for (const f of forbidden) maxLen = Math.max(maxLen, f.length);
  let best = 0;
  let left = 0; // every substring of word[left..right] is allowed
  for (let right = 0; right < word.length; right++) {
    // only substrings ending at `right` are new; check the short ones
    const stop = Math.max(left, right - maxLen + 1);
    for (let start = right; start >= stop; start--) {
      if (banned.has(word.substring(start, right + 1))) {
        left = start + 1;
        break;
      }
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { longestValidSubstring };
