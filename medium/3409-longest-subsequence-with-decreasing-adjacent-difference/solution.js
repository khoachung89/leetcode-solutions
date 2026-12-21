/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  const V = Math.max(...nums);
  // best[v][d]: longest valid subsequence ending with value v whose last
  // difference is >= d (a single element counts for every d)
  const best = Array.from({ length: V + 1 }, () => new Int32Array(V + 1));
  const ext = new Int32Array(V + 1);
  let ans = 1;
  for (const x of nums) {
    ext.fill(0); // ext[d]: longest new subsequence ending at x with last difference exactly d
    for (let v = 1; v <= V; v++) {
      const row = best[v];
      if (row[0]) {
        const d = Math.abs(x - v);
        if (row[d] + 1 > ext[d]) ext[d] = row[d] + 1;
      }
    }
    const row = best[x];
    let run = 1; // suffix maximum of ext, at least the single element x
    for (let d = V; d >= 0; d--) {
      if (ext[d] > run) run = ext[d];
      if (run > row[d]) row[d] = run;
    }
    if (row[0] > ans) ans = row[0];
  }
  return ans;
};

module.exports = { longestSubsequence };
