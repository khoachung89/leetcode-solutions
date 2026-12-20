/**
 * @param {number[]} widths
 * @param {string} s
 * @return {number[]}
 */
var numberOfLines = function (widths, s) {
  let lines = 1, used = 0;
  for (const ch of s) {
    const w = widths[ch.charCodeAt(0) - 97];
    if (used + w > 100) {
      // letter does not fit: start a new line
      lines++;
      used = 0;
    }
    used += w;
  }
  return [lines, used];
};

module.exports = { numberOfLines };
