/**
 * @param {string} word
 * @return {number}
 */
var minTimeToType = function (word) {
  // move the pointer the shorter way round the circle, then 1 second to type
  let total = 0;
  let cur = 0;
  for (let i = 0; i < word.length; i++) {
    const next = word.charCodeAt(i) - 97;
    const d = Math.abs(next - cur);
    total += Math.min(d, 26 - d) + 1;
    cur = next;
  }
  return total;
};

module.exports = { minTimeToType };
