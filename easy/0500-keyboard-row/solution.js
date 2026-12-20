/**
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (words) {
  const rowOf = new Map();
  ["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((keys, r) => {
    for (const ch of keys) rowOf.set(ch, r);
  });
  return words.filter((w) => {
    const rows = new Set();
    for (const ch of w.toLowerCase()) rows.add(rowOf.get(ch));
    return rows.size === 1;
  });
};

module.exports = { findWords };
