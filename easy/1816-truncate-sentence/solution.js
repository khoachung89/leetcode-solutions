/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var truncateSentence = function (s, k) {
  // Walk until the k-th space; everything before it is the answer.
  for (let i = 0; i < s.length; i++) {
    if (s[i] === " " && --k === 0) return s.slice(0, i);
  }
  return s;
};

module.exports = { truncateSentence };
