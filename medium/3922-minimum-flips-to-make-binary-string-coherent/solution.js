/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function (s) {
  const n = s.length;
  let ones = 0;
  for (const ch of s) if (ch === "1") ones++;
  const zeros = n - ones;
  // coherent strings: all ones, at most one '1', or '1' + zeros + '1'
  let best = Math.min(zeros, Math.max(ones - 1, 0));
  if (n >= 2) {
    const first = s[0] === "1" ? 1 : 0;
    const last = s[n - 1] === "1" ? 1 : 0;
    best = Math.min(best, (1 - first) + (1 - last) + (ones - first - last));
  }
  return best;
};

module.exports = { minFlips };
