/**
 * @param {string} s
 * @return {boolean}
 */
var isSubstringPresent = function (s) {
  const pairs = new Set();
  for (let i = 0; i + 1 < s.length; i++) pairs.add(s[i] + s[i + 1]);
  // every length-2 piece of reverse(s) is some pair of s read backwards
  for (const p of pairs) if (pairs.has(p[1] + p[0])) return true;
  return false;
};

module.exports = { isSubstringPresent };
