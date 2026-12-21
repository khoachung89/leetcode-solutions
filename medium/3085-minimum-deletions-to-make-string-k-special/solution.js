/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumDeletions = function (word, k) {
  const count = new Array(26).fill(0);
  for (const ch of word) count[ch.charCodeAt(0) - 97]++;
  const freqs = count.filter((f) => f > 0);
  let best = word.length;
  // try each existing frequency as the smallest one we keep
  for (const low of freqs) {
    let deleted = 0;
    for (const f of freqs) {
      if (f < low) deleted += f; // too rare: remove the letter entirely
      else if (f > low + k) deleted += f - (low + k); // too common: trim down to low + k
    }
    best = Math.min(best, deleted);
  }
  return best;
};

module.exports = { minimumDeletions };
