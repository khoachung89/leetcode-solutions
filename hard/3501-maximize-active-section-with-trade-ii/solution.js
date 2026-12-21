/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var maxActiveSectionsAfterTrade = function (s, queries) {
  const n = s.length;
  let ones = 0;
  const starts = [], ends = []; // the maximal blocks of '0's, as [start, end]
  for (let i = 0; i < n; ) {
    if (s[i] === "0") {
      let j = i;
      while (j < n && s[j] === "0") j++;
      starts.push(i);
      ends.push(j - 1);
      i = j;
    } else {
      ones++;
      i++;
    }
  }
  const m = starts.length;
  const lens = starts.map((b, i) => ends[i] - b + 1);

  // pair[i] = lens[i] + lens[i + 1]; sparse table for range maximum
  const pair = [];
  for (let i = 0; i + 1 < m; i++) pair.push(lens[i] + lens[i + 1]);
  const table = [pair];
  for (let step = 1; 2 * step <= pair.length; step *= 2) {
    const prev = table[table.length - 1];
    const next = [];
    for (let i = 0; i + step < prev.length; i++) next.push(Math.max(prev[i], prev[i + step]));
    table.push(next);
  }
  const rangeMax = (lo, hi) => {
    if (lo > hi) return 0;
    const lvl = 31 - Math.clz32(hi - lo + 1);
    return Math.max(table[lvl][lo], table[lvl][hi - (1 << lvl) + 1]);
  };
  // first index with arr[idx] >= x (arr sorted ascending)
  const lowerBound = (arr, x) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  return queries.map(([l, r]) => {
    const a = lowerBound(ends, l); // first zero run reaching into [l, r]
    const b = lowerBound(starts, r + 1) - 1; // last zero run starting inside [l, r]
    let gain = 0;
    if (b - a >= 1) {
      const lenA = ends[a] - Math.max(starts[a], l) + 1; // first run, clipped at l
      const lenB = Math.min(ends[b], r) - starts[b] + 1; // last run, clipped at r
      if (b === a + 1) gain = lenA + lenB;
      else gain = Math.max(lenA + lens[a + 1], lens[b - 1] + lenB, rangeMax(a + 1, b - 2));
    }
    return ones + gain;
  });
};

module.exports = { maxActiveSectionsAfterTrade };
