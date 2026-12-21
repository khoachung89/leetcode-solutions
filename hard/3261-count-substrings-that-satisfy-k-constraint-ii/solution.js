/**
 * @param {string} s
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var countKConstraintSubstrings = function (s, k, queries) {
  const n = s.length;
  // left[r]: smallest start such that s[left[r]..r] is valid (non-decreasing in r)
  const left = new Array(n);
  const cnt = [0, 0];
  let lo = 0;
  for (let r = 0; r < n; r++) {
    cnt[s.charCodeAt(r) - 48]++;
    while (cnt[0] > k && cnt[1] > k) {
      cnt[s.charCodeAt(lo) - 48]--;
      lo++;
    }
    left[r] = lo;
  }
  // pre[r + 1] = sum over ends e <= r of (e - left[e] + 1)
  const pre = new Array(n + 1).fill(0);
  for (let r = 0; r < n; r++) pre[r + 1] = pre[r] + r - left[r] + 1;
  // first[l]: first end e with left[e] > l (n if none)
  const first = new Array(n);
  let e = 0;
  for (let l = 0; l < n; l++) {
    while (e < n && left[e] <= l) e++;
    first[l] = e;
  }
  return queries.map(([l, r]) => {
    const j = Math.min(r + 1, first[l]);
    const m = j - l; // ends l..j-1: every start from l works
    return (m * (m + 1)) / 2 + pre[r + 1] - pre[j];
  });
};

module.exports = { countKConstraintSubstrings };
