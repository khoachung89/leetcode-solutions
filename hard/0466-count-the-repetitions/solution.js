/**
 * @param {string} s1
 * @param {number} n1
 * @param {string} s2
 * @param {number} n2
 * @return {number}
 */
var getMaxRepetitions = function (s1, n1, s2, n2) {
  // After each copy of s1, remember the position inside s2 and how many whole
  // copies of s2 were matched. The position repeats within len(s2) + 1 copies.
  const seen = new Map(); // index in s2 -> [copies of s1 used, copies of s2 matched]
  let index = 0;
  let count = 0;
  let used = 0;
  while (used < n1) {
    for (const ch of s1) {
      if (ch === s2[index]) {
        index++;
        if (index === s2.length) {
          index = 0;
          count++;
        }
      }
    }
    used++;
    const prev = seen.get(index);
    if (prev !== undefined) {
      const periodUsed = used - prev[0];
      const periodCount = count - prev[1];
      const cycles = Math.floor((n1 - used) / periodUsed);
      used += cycles * periodUsed;
      count += cycles * periodCount;
      seen.clear(); // finish the few leftover copies one by one
    } else {
      seen.set(index, [used, count]);
    }
  }
  return Math.floor(count / n2);
};

module.exports = { getMaxRepetitions };
