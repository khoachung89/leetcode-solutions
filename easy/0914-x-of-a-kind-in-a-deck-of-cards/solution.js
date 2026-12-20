/**
 * @param {number[]} deck
 * @return {boolean}
 */
var hasGroupsSizeX = function (deck) {
  const count = new Map();
  for (const card of deck) count.set(card, (count.get(card) || 0) + 1);
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let g = 0;
  for (const c of count.values()) g = gcd(g, c); // a group size must divide every count
  return g >= 2;
};

module.exports = { hasGroupsSizeX };
