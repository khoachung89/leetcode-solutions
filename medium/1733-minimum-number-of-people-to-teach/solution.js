/**
 * @param {number} n
 * @param {number[][]} languages
 * @param {number[][]} friendships
 * @return {number}
 */
var minimumTeachings = function (n, languages, friendships) {
  const known = languages.map((langs) => new Set(langs));
  // users who are in at least one friendship without a shared language
  const stuck = new Set();
  for (const [u, v] of friendships) {
    const a = known[u - 1], b = known[v - 1];
    let shared = false;
    for (const lang of a) {
      if (b.has(lang)) {
        shared = true;
        break;
      }
    }
    if (!shared) {
      stuck.add(u - 1);
      stuck.add(v - 1);
    }
  }
  if (stuck.size === 0) return 0;
  // teach the language already known by the most stuck users
  const speakers = new Array(n + 1).fill(0);
  for (const user of stuck) {
    for (const lang of known[user]) speakers[lang]++;
  }
  return stuck.size - Math.max(...speakers);
};

module.exports = { minimumTeachings };
