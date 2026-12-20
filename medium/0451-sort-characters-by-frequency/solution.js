/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
  const count = new Map();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  // buckets[f] = characters that occur exactly f times (f is at most s.length).
  const buckets = Array.from({ length: s.length + 1 }, () => []);
  for (const [ch, f] of count) buckets[f].push(ch);
  const parts = [];
  for (let f = s.length; f > 0; f--) {
    for (const ch of buckets[f]) parts.push(ch.repeat(f));
  }
  return parts.join("");
};

module.exports = { frequencySort };
