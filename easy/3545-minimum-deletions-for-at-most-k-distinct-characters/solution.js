/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function (s, k) {
  const count = new Map();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  const freq = [...count.values()].sort((a, b) => a - b);
  let deleted = 0;
  for (let i = 0; i < freq.length - k; i++) deleted += freq[i]; // drop the rarest letters
  return deleted;
};

module.exports = { minDeletion };
