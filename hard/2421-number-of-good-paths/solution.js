/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfGoodPaths = function (vals, edges) {
  const n = vals.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => vals[a] - vals[b]);
  let answer = n; // every single node is a good path by itself
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && vals[order[j]] === vals[order[i]]) j++;
    // Activate this value: join each node with neighbours whose value is not larger.
    for (let t = i; t < j; t++) {
      const u = order[t];
      for (const w of adj[u]) {
        if (vals[w] <= vals[u]) {
          const ru = find(u);
          const rw = find(w);
          if (ru !== rw) parent[ru] = rw;
        }
      }
    }
    // Nodes of this value in one component are pairwise connected through smaller-or-equal values.
    const count = new Map();
    for (let t = i; t < j; t++) {
      const r = find(order[t]);
      count.set(r, (count.get(r) || 0) + 1);
    }
    for (const c of count.values()) answer += (c * (c - 1)) / 2;
    i = j;
  }
  return answer;
};

module.exports = { numberOfGoodPaths };
