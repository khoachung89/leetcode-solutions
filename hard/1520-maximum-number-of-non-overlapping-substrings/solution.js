/**
 * @param {string} s
 * @return {string[]}
 */
var maxNumOfSubstrings = function (s) {
  const first = new Array(26).fill(-1);
  const last = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }
  // For each letter, the smallest valid substring that starts at its first occurrence.
  const intervals = [];
  for (let c = 0; c < 26; c++) {
    if (first[c] === -1) continue;
    const lo = first[c];
    let hi = last[c];
    let ok = true;
    for (let i = lo; i <= hi; i++) {
      const d = s.charCodeAt(i) - 97;
      if (first[d] < lo) {
        ok = false;
        break;
      }
      hi = Math.max(hi, last[d]);
    }
    if (ok) intervals.push([lo, hi]);
  }
  // Valid intervals are nested or disjoint: take them by smallest right end.
  intervals.sort((a, b) => a[1] - b[1]);
  const ans = [];
  let prevEnd = -1;
  for (const [lo, hi] of intervals) {
    if (lo > prevEnd) {
      ans.push(s.slice(lo, hi + 1));
      prevEnd = hi;
    }
  }
  return ans;
};

module.exports = { maxNumOfSubstrings };
