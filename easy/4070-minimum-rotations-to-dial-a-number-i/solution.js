/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function (s) {
  let cur = 0;
  let total = 0;
  for (const ch of s) {
    const d = ch.charCodeAt(0) - 48;
    const diff = Math.abs(d - cur);
    total += Math.min(diff, 10 - diff);
    cur = d;
  }
  return total;
};

module.exports = { minRotations };
