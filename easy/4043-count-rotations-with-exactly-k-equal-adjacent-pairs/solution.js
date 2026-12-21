/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countRotations = function (s, k) {
  const n = s.length;
  // equal neighbours around the circle; a rotation starting at r cuts only the pair (r-1, r)
  const same = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    same.push(s[i] === s[(i + 1) % n] ? 1 : 0);
    total += same[i];
  }
  let res = 0;
  for (let r = 0; r < n; r++) {
    if (total - same[(r - 1 + n) % n] === k) res++;
  }
  return res;
};

module.exports = { countRotations };
