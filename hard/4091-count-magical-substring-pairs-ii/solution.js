/**
 * @param {string} s
 * @return {number}
 */
var countMagicalPairs = function (s) {
  const n = s.length;
  const W = 27;
  // right[st * W + d] = number of substrings starting at st with exactly d distinct letters.
  const right = new Int32Array(n * W);
  let firsts = []; // first occurrence of each letter at or after st, ascending
  for (let st = n - 1; st >= 0; st--) {
    const c = s[st];
    firsts = firsts.filter((p) => s[p] !== c);
    firsts.unshift(st);
    const m = firsts.length;
    for (let d = 1; d <= m; d++) {
      const nxt = d < m ? firsts[d] : n;
      right[st * W + d] = nxt - firsts[d - 1];
    }
  }

  let ans = 0;
  let lasts = []; // last occurrence of each letter at or before j, descending
  for (let j = 0; j < n - 1; j++) {
    const c = s[j];
    lasts = lasts.filter((p) => s[p] !== c);
    lasts.unshift(j);
    const m = lasts.length;
    const base = (j + 1) * W;
    for (let d = 1; d <= m; d++) {
      const prv = d < m ? lasts[d] : -1;
      ans += (lasts[d - 1] - prv) * right[base + d];
    }
  }
  return ans;
};

module.exports = { countMagicalPairs };
