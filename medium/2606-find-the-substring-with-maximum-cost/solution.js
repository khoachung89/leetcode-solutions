/**
 * @param {string} s
 * @param {string} chars
 * @param {number[]} vals
 * @return {number}
 */
var maximumCostSubstring = function (s, chars, vals) {
  const value = Array.from({ length: 26 }, (_, i) => i + 1);
  for (let i = 0; i < chars.length; i++) value[chars.charCodeAt(i) - 97] = vals[i];
  let best = 0, cur = 0; // the empty substring costs 0
  for (let i = 0; i < s.length; i++) {
    cur = Math.max(0, cur + value[s.charCodeAt(i) - 97]);
    best = Math.max(best, cur);
  }
  return best;
};

module.exports = { maximumCostSubstring };
