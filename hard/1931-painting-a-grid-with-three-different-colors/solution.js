/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var colorTheGrid = function (m, n) {
  const MOD = 1000000007;
  // Every valid colouring of one column of height m (no two vertical neighbours equal).
  const cols = [];
  const build = (col) => {
    if (col.length === m) {
      cols.push(col.slice());
      return;
    }
    for (let c = 0; c < 3; c++) {
      if (col.length === 0 || col[col.length - 1] !== c) {
        col.push(c);
        build(col);
        col.pop();
      }
    }
  };
  build([]);
  const k = cols.length;
  // Two columns may stand side by side when no row repeats a colour.
  const nxt = [];
  for (let i = 0; i < k; i++) {
    const list = [];
    for (let j = 0; j < k; j++) {
      let ok = true;
      for (let r = 0; r < m; r++) {
        if (cols[i][r] === cols[j][r]) {
          ok = false;
          break;
        }
      }
      if (ok) list.push(j);
    }
    nxt.push(list);
  }
  let ways = new Array(k).fill(1); // first column
  for (let step = 1; step < n; step++) {
    const next = new Array(k).fill(0);
    for (let i = 0; i < k; i++) {
      if (ways[i] === 0) continue;
      for (const j of nxt[i]) next[j] = (next[j] + ways[i]) % MOD;
    }
    ways = next;
  }
  let total = 0;
  for (const w of ways) total = (total + w) % MOD;
  return total;
};

module.exports = { colorTheGrid };
