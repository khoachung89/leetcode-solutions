/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var platesBetweenCandles = function (s, queries) {
  const n = s.length;
  const plates = new Array(n + 1).fill(0);
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);
  let last = -1;
  for (let i = 0; i < n; i++) {
    plates[i + 1] = plates[i] + (s[i] === "*" ? 1 : 0);
    if (s[i] === "|") last = i;
    left[i] = last;
  }
  last = n;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === "|") last = i;
    right[i] = last;
  }
  return queries.map(([lo, hi]) => {
    const a = right[lo];
    const b = left[hi];
    return a < b ? plates[b] - plates[a] : 0;
  });
};

module.exports = { platesBetweenCandles };
