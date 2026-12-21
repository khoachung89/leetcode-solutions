/**
 * @param {number} side
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var maxDistance = function (side, points, k) {
  const perimeter = 4 * side;
  // Unfold the boundary into a line: left, top, right, bottom side.
  const pos = points.map(([x, y]) => {
    if (x === 0) return y;
    if (y === side) return side + x;
    if (x === side) return 3 * side - y;
    return 4 * side - x;
  }).sort((a, b) => a - b);
  const n = pos.length;
  const nxt = new Int32Array(n);

  const feasible = (d) => {
    let j = 0;
    for (let i = 0; i < n; i++) {
      while (j < n && pos[j] - pos[i] < d) j++;
      nxt[i] = j; // first point at least d further along
    }
    for (let start = 0; start < n; start++) {
      let cur = start;
      for (let step = 1; step < k; step++) {
        cur = nxt[cur];
        if (cur === n) return false; // later starts only move every pick further right
      }
      if (pos[start] + perimeter - pos[cur] >= d) return true;
    }
    return false;
  };

  let lo = 1, hi = side;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (feasible(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxDistance };
