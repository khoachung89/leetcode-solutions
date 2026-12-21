/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {boolean}
 */
var isPossibleToRearrange = function (s, t, k) {
  const m = s.length / k;
  const count = new Map();
  for (let i = 0; i < s.length; i += m) {
    const p = s.substring(i, i + m);
    count.set(p, (count.get(p) || 0) + 1);
  }
  for (let i = 0; i < t.length; i += m) {
    const p = t.substring(i, i + m);
    const c = count.get(p) || 0;
    if (c === 0) return false; // t needs a chunk s does not have (any more)
    count.set(p, c - 1);
  }
  return true;
};

module.exports = { isPossibleToRearrange };
