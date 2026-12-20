/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var minimumScore = function (nums, edges) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // iterative DFS from node 0: entry/exit times and subtree XOR
  const tin = new Int32Array(n);
  const tout = new Int32Array(n);
  const sub = nums.slice();
  const parent = new Int32Array(n).fill(-1);
  const seen = new Uint8Array(n);
  let timer = 0;
  const stack = [[0, false]];
  while (stack.length > 0) {
    const [v, done] = stack.pop();
    if (done) {
      tout[v] = timer++;
      if (parent[v] >= 0) sub[parent[v]] ^= sub[v];
      continue;
    }
    seen[v] = 1;
    tin[v] = timer++;
    stack.push([v, true]);
    for (const u of adj[v]) {
      if (!seen[u]) {
        parent[u] = v;
        stack.push([u, false]);
      }
    }
  }
  const total = sub[0];
  const isAncestor = (a, b) => tin[a] < tin[b] && tout[b] < tout[a];
  let best = Infinity;
  // removing the edge above node i cuts off subtree i; try every pair of such cuts
  for (let i = 1; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let x, y, z;
      if (isAncestor(i, j)) {
        x = sub[j]; y = sub[i] ^ sub[j]; z = total ^ sub[i];
      } else if (isAncestor(j, i)) {
        x = sub[i]; y = sub[j] ^ sub[i]; z = total ^ sub[j];
      } else {
        x = sub[i]; y = sub[j]; z = total ^ sub[i] ^ sub[j];
      }
      const score = Math.max(x, y, z) - Math.min(x, y, z);
      if (score < best) best = score;
    }
  }
  return best;
};

module.exports = { minimumScore };
