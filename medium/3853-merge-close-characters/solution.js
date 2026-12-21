/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var mergeCharacters = function (s, k) {
  const chars = s.split("");
  let merged = true;
  while (merged) {
    merged = false;
    const n = chars.length;
    for (let i = 0; i < n && !merged; i++) {
      for (let j = i + 1; j < Math.min(n, i + k + 1); j++) {
        if (chars[j] === chars[i]) {
          chars.splice(j, 1); // the right one merges into the left one
          merged = true;
          break;
        }
      }
    }
  }
  return chars.join("");
};

module.exports = { mergeCharacters };
