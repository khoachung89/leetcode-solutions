/**
 * @param {string} order
 * @param {string} s
 * @return {string}
 */
function customSortString(order, s) {
  // Counting sort with a custom alphabet: the letters of `order` first, in that order,
  // then every letter of s that order does not mention.
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) || 0) + 1);
  const parts = [];
  for (const c of order) {
    if (count.has(c)) {
      parts.push(c.repeat(count.get(c)));
      count.delete(c);
    }
  }
  for (const [c, k] of count) parts.push(c.repeat(k));
  return parts.join("");
}

module.exports = { customSortString };
