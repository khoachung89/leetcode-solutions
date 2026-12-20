/**
 * @param {string} s
 * @return {number}
 */
var largestVariance = function (s) {
  const present = [...new Set(s)];
  const NEG = -1e9;
  let best = 0;
  for (const a of present) {
    // a is counted +1 (should be frequent)
    for (const b of present) {
      // b is counted -1 (must appear)
      if (a === b) continue;
      // anyEnd: best sum of a substring ending here (empty allowed = 0)
      // withB: best sum of a substring ending here that contains a b
      let anyEnd = 0;
      let withB = NEG;
      for (const c of s) {
        if (c === a) {
          anyEnd += 1;
          withB += 1;
        } else if (c === b) {
          // extend anything (or start fresh) and now it contains b
          withB = Math.max(anyEnd, 0) - 1;
          anyEnd = Math.max(anyEnd, 0) - 1;
        } else {
          continue;
        }
        anyEnd = Math.max(anyEnd, 0);
        if (withB > best) best = withB;
      }
    }
  }
  return best;
};

module.exports = { largestVariance };
