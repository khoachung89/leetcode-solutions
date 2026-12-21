/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  // the smallest letter other than 'a' has the longest way round to 'a';
  // on that way it sweeps up every larger letter, so its distance is the answer
  let best = 0;
  for (const ch of s) {
    const off = ch.charCodeAt(0) - 97;
    if (off !== 0) best = Math.max(best, 26 - off);
  }
  return best;
};

module.exports = { minOperations };
