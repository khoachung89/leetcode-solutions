/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} labels
 * @return {number[]}
 */
var countSubTrees = function (n, edges, labels) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const cnt = new Array(26).fill(0); // nodes of each label finished so far
  const before = new Array(n).fill(0); // cnt[label] when we entered the node
  const ans = new Array(n).fill(0);
  const visited = new Array(n).fill(false);
  const stack = [0]; // v >= 0: enter v; ~v: leave v
  while (stack.length) {
    let v = stack.pop();
    if (v >= 0) {
      visited[v] = true;
      before[v] = cnt[labels.charCodeAt(v) - 97];
      stack.push(~v);
      for (const u of adj[v]) if (!visited[u]) stack.push(u);
    } else {
      v = ~v;
      const l = labels.charCodeAt(v) - 97;
      cnt[l]++;
      ans[v] = cnt[l] - before[v];
    }
  }
  return ans;
};

module.exports = { countSubTrees };
