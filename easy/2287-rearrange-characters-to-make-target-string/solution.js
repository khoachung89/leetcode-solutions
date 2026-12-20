/**
 * @param {string} s
 * @param {string} target
 * @return {number}
 */
var rearrangeCharacters = function (s, target) {
  const have = new Array(26).fill(0);
  const need = new Array(26).fill(0);
  for (const ch of s) have[ch.charCodeAt(0) - 97]++;
  for (const ch of target) need[ch.charCodeAt(0) - 97]++;
  let best = Infinity;
  for (let c = 0; c < 26; c++) {
    if (need[c] > 0) best = Math.min(best, Math.floor(have[c] / need[c]));
  }
  return best;
};

module.exports = { rearrangeCharacters };
