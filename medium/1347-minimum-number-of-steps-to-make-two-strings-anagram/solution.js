/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minSteps = function (s, t) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  // A positive count is a letter t is short of; each shortfall costs one replacement.
  let steps = 0;
  for (const c of count) if (c > 0) steps += c;
  return steps;
};

module.exports = { minSteps };
