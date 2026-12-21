/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} group
 * @return {number}
 */
var interactionCosts = function (n, edges, group) {
  // compress the group labels to 0..g-1
  const ids = new Map();
  const label = group.map((x) => {
    if (!ids.has(x)) ids.set(x, ids.size);
    return ids.get(x);
  });
  const g = ids.size;
  const total = new Array(g).fill(0);
  for (const x of label) total[x]++;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  // iterative DFS order from node 0
  const parent = new Int32Array(n).fill(-1);
  const seen = new Uint8Array(n);
  const order = [];
  const stack = [0];
  seen[0] = 1;
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  // cnt[u * g + x]: members of group x inside the subtree of u
  const cnt = new Float64Array(n * g);
  for (let u = 0; u < n; u++) cnt[u * g + label[u]] = 1;
  let answer = 0;
  for (let k = order.length - 1; k > 0; k--) {
    const v = order[k];
    const p = parent[v];
    // the edge v-p lies on the path of every same-group pair it splits
    for (let x = 0; x < g; x++) {
      const c = cnt[v * g + x];
      if (c) {
        answer += c * (total[x] - c);
        cnt[p * g + x] += c;
      }
    }
  }
  return answer;
};

module.exports = { interactionCosts };
