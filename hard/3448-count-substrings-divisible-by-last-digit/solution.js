/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function (s) {
  // cnt[d][r]: substrings ending at the current position whose value mod d is r
  let cnt = [];
  for (let d = 0; d < 10; d++) cnt.push(new Array(d).fill(0));
  let total = 0;
  for (let p = 0; p < s.length; p++) {
    const x = s.charCodeAt(p) - 48;
    for (let d = 1; d < 10; d++) {
      const old = cnt[d], row = new Array(d).fill(0);
      for (let r = 0; r < d; r++) if (old[r]) row[(r * 10 + x) % d] += old[r];
      row[x % d] += 1; // the one-digit substring
      cnt[d] = row;
    }
    if (x) total += cnt[x][0];
  }
  return total;
};

module.exports = { countSubstrings };
