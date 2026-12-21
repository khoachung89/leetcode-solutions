/**
 * @param {string} s
 * @return {number}
 */
var maximumLengthSubstring = function (s) {
  const count = new Array(26).fill(0);
  let best = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right) - 97;
    count[c]++;
    while (count[c] > 2) { // only the new character can be over the limit
      count[s.charCodeAt(left) - 97]--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { maximumLengthSubstring };
