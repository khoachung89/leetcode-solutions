/**
 * @param {number[]} start
 * @param {number[]} target
 * @param {number[][]} specialRoads
 * @return {number}
 */
var minimumCost = function (start, target, specialRoads) {
  const [tx, ty] = target;
  // node 0 is the start, node j + 1 is the end point of road j
  const pts = [[start[0], start[1]], ...specialRoads.map((r) => [r[2], r[3]])];
  const k = pts.length;
  const dist = new Array(k).fill(Infinity);
  dist[0] = 0;
  const done = new Array(k).fill(false);
  let best = Math.abs(tx - start[0]) + Math.abs(ty - start[1]);
  for (let it = 0; it < k; it++) {
    let u = -1;
    for (let v = 0; v < k; v++) if (!done[v] && (u === -1 || dist[v] < dist[u])) u = v;
    if (dist[u] === Infinity) break;
    done[u] = true;
    const [ux, uy] = pts[u];
    best = Math.min(best, dist[u] + Math.abs(tx - ux) + Math.abs(ty - uy));
    specialRoads.forEach(([x1, y1, , , cost], j) => {
      const nd = dist[u] + Math.abs(x1 - ux) + Math.abs(y1 - uy) + cost;
      if (nd < dist[j + 1]) dist[j + 1] = nd;
    });
  }
  return best;
};

module.exports = { minimumCost };
