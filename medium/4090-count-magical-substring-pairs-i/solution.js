/**
 * @param {string} s
 * @return {number}
 */
function countMagicalPairs(s) {
  const n = s.length;

  // res[j][d] = number of substrings t[i..j] with exactly d distinct letters
  function countsEnding(t) {
    const last = new Array(26).fill(-1);
    const res = [];
    for (let j = 0; j < t.length; j++) {
      last[t.charCodeAt(j) - 97] = j;
      const starts = last.filter((p) => p >= 0).sort((x, y) => y - x);
      const row = new Array(27).fill(0);
      for (let d = 0; d < starts.length; d++) {
        const lower = d + 1 < starts.length ? starts[d + 1] : -1;
        row[d + 1] = starts[d] - lower; // i in (lower, starts[d]]
      }
      res.push(row);
    }
    return res;
  }

  const left = countsEnding(s); // substrings ending at j
  const right = countsEnding(s.split("").reverse().join("")).reverse(); // starting at k
  let total = 0;
  for (let j = 0; j + 1 < n; j++) {
    for (let d = 1; d <= 26; d++) total += left[j][d] * right[j + 1][d];
  }
  return total;
}

module.exports = { countMagicalPairs };
