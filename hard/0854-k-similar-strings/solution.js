/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var kSimilarity = function (s1, s2) {
  if (s1 === s2) return 0;
  const n = s1.length;
  const seen = new Set([s1]);
  let queue = [s1];
  let swaps = 0;
  while (queue.length > 0) {
    swaps++;
    const next = [];
    for (const cur of queue) {
      let i = 0;
      while (cur[i] === s2[i]) i++; // first position still wrong
      const chars = cur.split("");
      for (let j = i + 1; j < n; j++) {
        // only swaps that put the right letter at i, taken from a position that is itself wrong
        if (cur[j] === s2[i] && cur[j] !== s2[j]) {
          [chars[i], chars[j]] = [chars[j], chars[i]];
          const cand = chars.join("");
          [chars[i], chars[j]] = [chars[j], chars[i]];
          if (cand === s2) return swaps;
          if (!seen.has(cand)) {
            seen.add(cand);
            next.push(cand);
          }
        }
      }
    }
    queue = next;
  }
  return swaps; // unreachable: s1 and s2 are anagrams
};

module.exports = { kSimilarity };
