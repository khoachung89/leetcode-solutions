/**
 * @param {string[]} ideas
 * @return {number}
 */
var distinctNames = function (ideas) {
  // groups[c]: set of suffixes (word without its first letter) that start with letter c
  const groups = Array.from({ length: 26 }, () => new Set());
  for (const w of ideas) groups[w.charCodeAt(0) - 97].add(w.slice(1));
  let total = 0;
  for (let a = 0; a < 26; a++) {
    if (groups[a].size === 0) continue;
    for (let b = a + 1; b < 26; b++) {
      if (groups[b].size === 0) continue;
      let common = 0;
      for (const s of groups[a]) if (groups[b].has(s)) common++;
      total += 2 * (groups[a].size - common) * (groups[b].size - common);
    }
  }
  return total;
};

module.exports = { distinctNames };
