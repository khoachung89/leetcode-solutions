// best value per column among the given [value, col] cells, then the three best columns
function top3(cells) {
  const best = new Map();
  for (const [v, c] of cells) {
    if (!best.has(c) || v > best.get(c)) best.set(c, v);
  }
  const arr = [...best].map(([c, v]) => [v, c]);
  arr.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  return arr.slice(0, 3);
}

/**
 * @param {number[][]} board
 * @return {number}
 */
var maximumValueSum = function (board) {
  const m = board.length;
  const rows = board.map((r) => top3(r.map((v, c) => [v, c])));
  // pre[i]: three best columns over rows 0..i; suf[i]: over rows i..m-1
  const pre = [rows[0]];
  for (let i = 1; i < m; i++) pre.push(top3(pre[i - 1].concat(rows[i])));
  const suf = new Array(m);
  suf[m - 1] = rows[m - 1];
  for (let i = m - 2; i >= 0; i--) suf[i] = top3(suf[i + 1].concat(rows[i]));
  let best = -Infinity;
  for (let i = 1; i < m - 1; i++) {
    for (const [v2, c2] of rows[i]) {
      for (const [v1, c1] of pre[i - 1]) {
        if (c1 === c2) continue;
        for (const [v3, c3] of suf[i + 1]) {
          if (c3 === c1 || c3 === c2) continue;
          best = Math.max(best, v1 + v2 + v3);
        }
      }
    }
  }
  return best;
};

module.exports = { maximumValueSum };
