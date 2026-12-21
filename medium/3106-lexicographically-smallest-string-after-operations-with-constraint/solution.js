/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var getSmallestString = function (s, k) {
  const out = [];
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 97;
    const toA = Math.min(c, 26 - c); // cyclic distance to 'a'
    if (k >= toA) {
      out.push("a");
      k -= toA;
    } else {
      out.push(String.fromCharCode(97 + c - k));
      k = 0;
    }
  }
  return out.join("");
};

module.exports = { getSmallestString };
