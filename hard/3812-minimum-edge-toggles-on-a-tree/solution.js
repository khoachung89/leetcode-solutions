/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} start
 * @param {string} target
 * @return {number[]}
 */
var minimumFlips = function (n, edges, start, target) {
  const need = new Array(n);
  let odd = 0;
  for (let i = 0; i < n; i++) {
    need[i] = start[i] !== target[i] ? 1 : 0;
    odd ^= need[i];
  }
  if (odd) return [-1];
  const adj = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], i) => {
    adj[a].push([b, i]);
    adj[b].push([a, i]);
  });
  const parent = new Array(n).fill(-1);
  const parentEdge = new Array(n).fill(-1);
  const visited = new Array(n).fill(false);
  const order = [0];
  const stack = [0];
  visited[0] = true;
  while (stack.length) {
    const u = stack.pop();
    for (const [v, i] of adj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        parent[v] = u;
        parentEdge[v] = i;
        order.push(v);
        stack.push(v);
      }
    }
  }
  const chosen = [];
  for (let k = order.length - 1; k > 0; k--) {
    const u = order[k];
    if (need[u]) {
      chosen.push(parentEdge[u]);
      need[parent[u]] ^= 1;
    }
  }
  return chosen.sort((a, b) => a - b);
};

module.exports = { minimumFlips };
