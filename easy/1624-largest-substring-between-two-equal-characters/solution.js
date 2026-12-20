/**
 * @param {string} s
 * @return {number}
 */
var maxLengthBetweenEqualCharacters = function (s) {
  const first = new Array(26).fill(-1); // letter -> index of its first occurrence
  let best = -1;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] >= 0) best = Math.max(best, i - first[c] - 1);
    else first[c] = i;
  }
  return best;
};

module.exports = { maxLengthBetweenEqualCharacters };
