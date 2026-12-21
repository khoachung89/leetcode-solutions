/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function (a, b, x, y) {
  const la = a.length;
  const lb = b.length;
  const length = lb * y; // length of b repeated y times (fits exactly in a double)
  const gcd = (p, q) => (q === 0 ? p : gcd(q, p % q));
  // Pairs (i mod la, i mod lb) repeat every lcm(la, lb) characters.
  const check = Math.min(length, (la * lb) / gcd(la, lb));
  for (let offset = 0; offset < la; offset++) {
    if (offset + length > la * x) break; // would run past the end of a repeated x times
    let ok = true;
    for (let i = 0; i < check && ok; i++) {
      if (b[i % lb] !== a[(offset + i) % la]) ok = false;
    }
    if (ok) return true;
  }
  return false;
};

module.exports = { repeatedStringMatch };
