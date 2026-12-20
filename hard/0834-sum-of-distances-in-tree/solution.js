/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var sumOfDistancesInTree = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // Iterative DFS from node 0: order lists every node after its parent.
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [];
  const stack = [0];
  seen[0] = true;
  while (stack.length > 0) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  // Pass 1 (children before parents): subtree sizes and the answer for root 0.
  const size = new Array(n).fill(1);
  const down = new Array(n).fill(0); // sum of distances from u to the nodes in its subtree
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const p = parent[u];
    if (p !== -1) {
      size[p] += size[u];
      down[p] += down[u] + size[u];
    }
  }
  // Pass 2 (parents before children): move the root across each edge.
  const ans = new Array(n).fill(0);
  ans[0] = down[0];
  for (const u of order) {
    const p = parent[u];
    // size[u] nodes get 1 closer, the other n - size[u] get 1 farther.
    if (p !== -1) ans[u] = ans[p] - size[u] + (n - size[u]);
  }
  return ans;
};

module.exports = { sumOfDistancesInTree };
