/**
 * @param {string} s
 * @return {string[]}
 */
var findRepeatedDnaSequences = function (s) {
  // Each base fits in 2 bits, so a 10-letter window is a 20-bit integer
  // that we can roll forward in O(1) per step.
  const L = 10;
  if (s.length <= L) return [];
  const code = { A: 0, C: 1, G: 2, T: 3 };
  const mask = (1 << (2 * L)) - 1;
  let window = 0;
  const seen = new Set();
  const added = new Set();
  const result = [];
  for (let i = 0; i < s.length; i++) {
    window = ((window << 2) | code[s[i]]) & mask;
    if (i >= L - 1) {
      if (seen.has(window)) {
        if (!added.has(window)) {
          added.add(window);
          result.push(s.substring(i - L + 1, i + 1));
        }
      } else {
        seen.add(window);
      }
    }
  }
  return result;
};

module.exports = { findRepeatedDnaSequences };
