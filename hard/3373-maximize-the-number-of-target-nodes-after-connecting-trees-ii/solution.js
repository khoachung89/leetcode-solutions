function colors(edges) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const color = new Array(n).fill(-1);
  color[0] = 0;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    for (const v of adj[u]) {
      if (color[v] < 0) {
        color[v] = color[u] ^ 1;
        stack.push(v);
      }
    }
  }
  return color;
}

/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @return {number[]}
 */
var maxTargetNodes = function (edges1, edges2) {
  const c1 = colors(edges1);
  const c2 = colors(edges2);
  const ones1 = c1.reduce((a, b) => a + b, 0);
  const size1 = [c1.length - ones1, ones1];
  const ones2 = c2.reduce((a, b) => a + b, 0);
  const best2 = Math.max(ones2, c2.length - ones2);
  return c1.map((c) => size1[c] + best2);
};

module.exports = { maxTargetNodes };
