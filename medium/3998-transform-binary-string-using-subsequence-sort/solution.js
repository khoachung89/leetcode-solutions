/**
 * @param {string} s
 * @param {string[]} strs
 * @return {boolean[]}
 */
var transformStr = function (s, strs) {
  const n = s.length;
  const prefix = new Array(n + 1).fill(0); // ones in s[0..i)
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (s[i] === "1" ? 1 : 0);
  const ones = prefix[n];

  const check = (t) => {
    // Same number of 1s, and no prefix of t may hold more 1s than the same prefix of s.
    let fixed = 0;
    let free = 0;
    for (const c of t) {
      if (c === "1") fixed++;
      else if (c === "?") free++;
    }
    const need = ones - fixed;
    if (need < 0 || need > free) return false;
    // The needed 1s go on the last question marks, keeping every prefix count lowest.
    let skip = free - need;
    let have = 0;
    for (let i = 0; i < n; i++) {
      const c = t[i];
      if (c === "?") {
        if (skip > 0) skip--;
        else have++;
      } else if (c === "1") {
        have++;
      }
      if (have > prefix[i + 1]) return false;
    }
    return true;
  };

  return strs.map(check);
};

module.exports = { transformStr };
