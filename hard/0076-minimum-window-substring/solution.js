/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function (s, t) {
  const need = new Array(128).fill(0); // how many more of each character the window still needs (negative = surplus)
  for (let i = 0; i < t.length; i++) need[t.charCodeAt(i)]++;
  let missing = t.length; // characters of t not yet covered by the window
  let bestStart = 0;
  let bestLen = s.length + 1;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const code = s.charCodeAt(right);
    if (need[code] > 0) missing--;
    need[code]--;
    if (missing === 0) {
      // drop surplus characters from the left; the window stays valid
      while (need[s.charCodeAt(left)] < 0) {
        need[s.charCodeAt(left)]++;
        left++;
      }
      if (right - left + 1 < bestLen) {
        bestStart = left;
        bestLen = right - left + 1;
      }
      // give up the leftmost needed character and look for the next window
      need[s.charCodeAt(left)]++;
      missing++;
      left++;
    }
  }
  return bestLen > s.length ? "" : s.substring(bestStart, bestStart + bestLen);
};

module.exports = { minWindow };
