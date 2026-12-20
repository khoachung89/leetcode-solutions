/**
 * @param {string} s
 * @return {number}
 */
var numberOfSubstrings = function (s) {
  // For each end index i, every start <= min(last a, last b, last c) works.
  const last = [-1, -1, -1];
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    last[s.charCodeAt(i) - 97] = i;
    total += Math.min(last[0], last[1], last[2]) + 1; // 0 until all three appeared
  }
  return total;
};

module.exports = { numberOfSubstrings };
