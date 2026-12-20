/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var magnificentSets = function (n, edges) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }

  // label components
  const comp = new Array(n + 1).fill(0);
  let comps = 0;
  for (let s = 1; s <= n; s++) {
    if (comp[s]) continue;
    comps++;
    comp[s] = comps;
    const stack = [s];
    while (stack.length) {
      const u = stack.pop();
      for (const v of adj[u]) {
        if (!comp[v]) {
          comp[v] = comps;
          stack.push(v);
        }
      }
    }
  }

  const best = new Array(comps + 1).fill(0);
  const dist = new Int32Array(n + 1);
  const q = new Int32Array(n);
  for (let s = 1; s <= n; s++) {
    // BFS from s; the number of levels is the group count when s is in group 1
    dist.fill(-1);
    dist[s] = 0;
    let head = 0, tail = 0;
    q[tail++] = s;
    let levels = 1;
    while (head < tail) {
      const u = q[head++];
      for (const v of adj[u]) {
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          levels = dist[v] + 1;
          q[tail++] = v;
        } else if (dist[v] === dist[u]) {
          return -1; // odd cycle: not bipartite
        }
      }
    }
    best[comp[s]] = Math.max(best[comp[s]], levels);
  }
  return best.reduce((x, y) => x + y, 0);
};

module.exports = { magnificentSets };
