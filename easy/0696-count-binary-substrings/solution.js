/**
 * @param {string} s
 * @return {number}
 */
var countBinarySubstrings = function (s) {
  // Between two neighbouring runs of lengths prev and cur, exactly
  // min(prev, cur) valid substrings straddle the boundary.
  let total = 0;
  let prev = 0;
  let cur = 1;
  for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
      cur++;
    } else {
      total += Math.min(prev, cur);
      prev = cur;
      cur = 1;
    }
  }
  return total + Math.min(prev, cur);
};

module.exports = { countBinarySubstrings };
