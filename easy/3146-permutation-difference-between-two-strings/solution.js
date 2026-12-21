/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function (s, t) {
  const pos = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) pos[s.charCodeAt(i) - 97] = i;
  let total = 0;
  for (let j = 0; j < t.length; j++) total += Math.abs(pos[t.charCodeAt(j) - 97] - j);
  return total;
};

module.exports = { findPermutationDifference };
