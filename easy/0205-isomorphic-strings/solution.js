/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
  const sToT = new Map();
  const tToS = new Map();
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];
    // The mapping must be consistent in both directions (a function and one-to-one).
    if (!sToT.has(a)) sToT.set(a, b);
    if (!tToS.has(b)) tToS.set(b, a);
    if (sToT.get(a) !== b || tToS.get(b) !== a) return false;
  }
  return true;
};

module.exports = { isIsomorphic };
