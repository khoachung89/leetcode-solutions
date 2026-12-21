/**
 * @param {number[]} xCoord
 * @param {number[]} yCoord
 * @return {number}
 */
var maxRectangleArea = function (xCoord, yCoord) {
  const n = xCoord.length;
  const ys = [...new Set(yCoord)].sort((a, b) => a - b);
  const m = ys.length;
  const rank = new Map();
  ys.forEach((y, i) => rank.set(y, i + 1));
  const tree = new Array(m + 1).fill(0);
  const add = (i) => {
    for (; i <= m; i += i & -i) tree[i]++;
  };
  const prefix = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const idx = Array.from({ length: n }, (_, i) => i);
  idx.sort((a, b) => xCoord[a] - xCoord[b] || yCoord[a] - yCoord[b]);
  const last = new Map(); // rank pair -> [x, count in [y1, y2] up to that column]
  let best = -1;
  let i = 0;
  while (i < n) {
    let j = i;
    const x = xCoord[idx[i]];
    while (j < n && xCoord[idx[j]] === x) {
      add(rank.get(yCoord[idx[j]]));
      j++;
    }
    for (let t = i; t < j - 1; t++) {
      const y1 = yCoord[idx[t]];
      const y2 = yCoord[idx[t + 1]];
      const r1 = rank.get(y1);
      const r2 = rank.get(y2);
      const cnt = prefix(r2) - prefix(r1 - 1);
      const key = r1 * (m + 1) + r2;
      const prev = last.get(key);
      if (prev !== undefined && cnt - prev[1] === 2) {
        best = Math.max(best, (x - prev[0]) * (y2 - y1));
      }
      last.set(key, [x, cnt]);
    }
    i = j;
  }
  return best;
};

module.exports = { maxRectangleArea };
