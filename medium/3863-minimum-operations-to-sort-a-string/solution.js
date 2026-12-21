/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  const n = s.length;
  let sorted = true;
  for (let i = 0; i + 1 < n; i++) if (s[i] > s[i + 1]) sorted = false;
  if (sorted) return 0;
  if (n === 2) return -1; // only single characters may be sorted
  let lo = s[0];
  let hi = s[0];
  for (const c of s) {
    if (c < lo) lo = c;
    if (c > hi) hi = c;
  }
  // One operation iff the first is the minimum or the last is the maximum.
  if (s[0] === lo || s[n - 1] === hi) return 1;
  // Two operations if the minimum occurs before the end or the maximum after the start.
  if (s.slice(0, n - 1).includes(lo) || s.slice(1).includes(hi)) return 2;
  return 3;
};

module.exports = { minOperations };
