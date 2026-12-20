/**
 * @param {number} n
 * @param {number[][]} lamps
 * @param {number[][]} queries
 * @return {number[]}
 */
var gridIllumination = function (n, lamps, queries) {
  // String keys: r * n + c could exceed 2^53 when n is near 10^9.
  const on = new Set();
  const rows = new Map(), cols = new Map(), diag = new Map(), anti = new Map();
  const add = (m, k, d) => m.set(k, (m.get(k) || 0) + d);
  const has = (m, k) => (m.get(k) || 0) > 0;
  const toggle = (r, c, d) => {
    add(rows, r, d);
    add(cols, c, d);
    add(diag, r - c, d);
    add(anti, r + c, d);
  };

  for (const [r, c] of lamps) {
    const key = r + "," + c;
    if (on.has(key)) continue;
    on.add(key);
    toggle(r, c, 1);
  }

  const ans = [];
  for (const [r, c] of queries) {
    const lit = has(rows, r) || has(cols, c) || has(diag, r - c) || has(anti, r + c);
    ans.push(lit ? 1 : 0);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc;
        const key = rr + "," + cc;
        if (on.has(key)) {
          on.delete(key);
          toggle(rr, cc, -1);
        }
      }
    }
  }
  return ans;
};

module.exports = { gridIllumination };
