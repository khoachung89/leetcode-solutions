/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var maxSubstringLength = function (s, k) {
  if (k === 0) return true;
  const n = s.length;
  const first = new Array(26).fill(-1), last = new Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }
  const intervals = [];
  for (let ch = 0; ch < 26; ch++) {
    if (first[ch] === -1) continue;
    const start = first[ch];
    let end = last[ch];
    let ok = true;
    for (let i = start; i <= end; i++) {
      const c = s.charCodeAt(i) - 97;
      if (first[c] < start) { ok = false; break; }
      end = Math.max(end, last[c]);
    }
    if (ok && !(start === 0 && end === n - 1)) intervals.push([start, end]);
  }
  intervals.sort((x, y) => x[1] - y[1]);
  let count = 0, prevEnd = -1;
  for (const [start, end] of intervals) {
    if (start > prevEnd) { count++; prevEnd = end; }
  }
  return count >= k;
};

module.exports = { maxSubstringLength };
