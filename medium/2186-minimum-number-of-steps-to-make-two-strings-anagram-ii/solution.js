/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minSteps = function (s, t) {
  const diff = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) diff[s.charCodeAt(i) - 97]++;
  for (let i = 0; i < t.length; i++) diff[t.charCodeAt(i) - 97]--;
  return diff.reduce((acc, d) => acc + Math.abs(d), 0);
};

module.exports = { minSteps };
