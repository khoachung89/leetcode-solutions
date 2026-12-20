/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  let diff = 0; // mismatches against the pattern "0101..."
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) - 48 !== i % 2) diff++;
  }
  return Math.min(diff, s.length - diff);
};

module.exports = { minOperations };
