/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStability = function (n, edges, k) {
  const find = (parent, x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  // mandatory edges must not close a cycle
  const base = Array.from({ length: n }, (_, i) => i);
  let mustMin = Infinity;
  for (const [u, v, s, must] of edges) {
    if (!must) continue;
    const a = find(base, u), b = find(base, v);
    if (a === b) return -1;
    base[a] = b;
    mustMin = Math.min(mustMin, s);
  }
  // can every edge of some spanning tree reach strength x?
  const feasible = (x) => {
    if (mustMin < x) return false;
    const par = Array.from({ length: n }, (_, i) => i);
    let comps = n;
    const join = (u, v) => {
      const a = find(par, u), b = find(par, v);
      if (a === b) return false;
      par[a] = b;
      comps--;
      return true;
    };
    for (const [u, v, , must] of edges) if (must) join(u, v);
    for (const [u, v, s, must] of edges) if (!must && s >= x) join(u, v);
    let used = 0;
    for (const [u, v, s, must] of edges) if (!must && s < x && x <= 2 * s && join(u, v)) used++;
    return comps === 1 && used <= k;
  };
  if (!feasible(1)) return -1;
  let lo = 1, hi = 2 * Math.max(...edges.map((e) => e[2]));
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (feasible(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxStability };
