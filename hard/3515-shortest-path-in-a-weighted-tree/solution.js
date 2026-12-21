/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var treeQueries = function (n, edges, queries) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  // iterative DFS from the root: Euler entry/exit times and parents
  const tin = new Int32Array(n + 1), tout = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1);
  const weight = new Array(n + 1).fill(0); // weight of the edge from a node up to its parent
  let timer = 0;
  const stack = [[1, 0, false]];
  while (stack.length) {
    const [u, p, done] = stack.pop();
    if (done) {
      tout[u] = timer;
      continue;
    }
    tin[u] = ++timer;
    parent[u] = p;
    stack.push([u, p, true]);
    for (const [v, w] of adj[u]) {
      if (v !== p) {
        weight[v] = w;
        stack.push([v, u, false]);
      }
    }
  }

  // Fenwick tree over Euler positions: range add, point query
  const bit = new Array(n + 2).fill(0);
  const add = (i, delta) => {
    for (; i <= n; i += i & -i) bit[i] += delta;
  };
  const point = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  };
  const addSubtree = (v, delta) => {
    add(tin[v], delta);
    add(tout[v] + 1, -delta);
  };
  for (let v = 2; v <= n; v++) addSubtree(v, weight[v]); // every node below v pays this edge

  const answer = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const [, u, v, w] = q;
      const child = parent[v] === u ? v : u;
      addSubtree(child, w - weight[child]);
      weight[child] = w;
    } else {
      answer.push(point(tin[q[1]]));
    }
  }
  return answer;
};

module.exports = { treeQueries };
