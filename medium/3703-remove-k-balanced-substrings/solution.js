/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeSubstring = function (s, k) {
  const runs = []; // stack of [char, count] for maximal runs of equal characters
  for (const c of s) {
    const top = runs[runs.length - 1];
    if (top && top[0] === c) top[1]++;
    else runs.push([c, 1]);
    const n = runs.length;
    // a run of exactly k ')' just formed on top of at least k '('
    if (c === ")" && runs[n - 1][1] === k && n >= 2 && runs[n - 2][1] >= k) {
      runs.pop();
      runs[n - 2][1] -= k;
      if (runs[n - 2][1] === 0) runs.pop();
    }
  }
  return runs.map(([c, cnt]) => c.repeat(cnt)).join("");
};

module.exports = { removeSubstring };
