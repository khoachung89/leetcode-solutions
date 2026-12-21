/**
 * @param {string[]} words
 * @param {number} k
 * @return {number}
 */
var prefixConnected = function (words, k) {
  const count = new Map();
  for (const w of words) {
    if (w.length < k) continue;
    const p = w.slice(0, k);
    count.set(p, (count.get(p) || 0) + 1);
  }
  let groups = 0;
  for (const c of count.values()) if (c >= 2) groups++;
  return groups;
};

module.exports = { prefixConnected };
