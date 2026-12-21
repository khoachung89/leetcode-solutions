/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} penalty
 * @return {number}
 */
var minCost = function (m, n, penalty) {
  // Dijkstra over states (cell, parity of the next action).
  // p = 1: next action is odd-numbered (right/down are free of penalty);
  // p = 0: next action is even-numbered (left/up are free of penalty).
  const total = m * n * 2;
  const dist = new Array(total).fill(Infinity);
  // Binary min-heap stored in two parallel arrays (keys and states).
  const hk = [];
  const hv = [];
  const push = (k, v) => {
    let i = hk.length;
    hk.push(k);
    hv.push(v);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hk[p] <= k) break;
      hk[i] = hk[p];
      hv[i] = hv[p];
      i = p;
    }
    hk[i] = k;
    hv[i] = v;
  };
  const pop = () => {
    const k = hk.pop();
    const v = hv.pop();
    if (hk.length === 0) return;
    let i = 0;
    const len = hk.length;
    while (true) {
      let c = 2 * i + 1;
      if (c >= len) break;
      if (c + 1 < len && hk[c + 1] < hk[c]) c++;
      if (hk[c] >= k) break;
      hk[i] = hk[c];
      hv[i] = hv[c];
      i = c;
    }
    hk[i] = k;
    hv[i] = v;
  };
  const DI = [0, 1, 0, -1];
  const DJ = [1, 0, -1, 0];
  const FWD = [true, true, false, false];
  dist[1] = 1;
  push(1, 1);
  while (hk.length > 0) {
    const d = hk[0];
    const s = hv[0];
    pop();
    if (d > dist[s]) continue;
    const cell = s >> 1;
    const p = s & 1;
    const i = Math.floor(cell / n);
    const j = cell % n;
    if (i === m - 1 && j === n - 1) return d;
    const pen = penalty[i][j];
    const q = 1 - p;
    // Wait in place: pay the penalty, parity flips.
    let t = (cell << 1) | q;
    let nd = d + pen;
    if (nd < dist[t]) {
      dist[t] = nd;
      push(nd, t);
    }
    for (let k = 0; k < 4; k++) {
      const ni = i + DI[k];
      const nj = j + DJ[k];
      if (ni < 0 || ni >= m || nj < 0 || nj >= n) continue;
      let cost = (ni + 1) * (nj + 1);
      if (FWD[k] !== (p === 1)) cost += pen;
      t = ((ni * n + nj) << 1) | q;
      nd = d + cost;
      if (nd < dist[t]) {
        dist[t] = nd;
        push(nd, t);
      }
    }
  }
  return -1;
};

module.exports = { minCost };
