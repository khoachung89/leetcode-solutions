/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isTransformable = function (s, t) {
  // Positions in s of each digit, in increasing order, read through a head pointer.
  const pos = Array.from({ length: 10 }, () => []);
  for (let i = 0; i < s.length; i++) pos[s.charCodeAt(i) - 48].push(i);
  const head = new Array(10).fill(0);
  for (let k = 0; k < t.length; k++) {
    const d = t.charCodeAt(k) - 48;
    if (head[d] === pos[d].length) return false; // t needs more of this digit than s has
    const i = pos[d][head[d]];
    // A smaller digit still waiting to the left of i blocks it.
    for (let smaller = 0; smaller < d; smaller++) {
      if (head[smaller] < pos[smaller].length && pos[smaller][head[smaller]] < i) return false;
    }
    head[d]++;
  }
  return true;
};

module.exports = { isTransformable };
