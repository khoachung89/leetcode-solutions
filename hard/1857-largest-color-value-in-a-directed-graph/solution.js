/**
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var largestPathValue = function (colors, edges) {
  const n = colors.length;
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Int32Array(n);
  for (const [u, v] of edges) {
    adj[u].push(v);
    indeg[v]++;
  }
  // best[u * 26 + c]: most nodes of color c on a path that ends at u
  const best = new Int32Array(n * 26);
  const queue = [];
  for (let u = 0; u < n; u++) if (indeg[u] === 0) queue.push(u);
  let head = 0, answer = 0;
  while (head < queue.length) {
    const u = queue[head++];
    const c = colors.charCodeAt(u) - 97;
    best[u * 26 + c]++; // count u itself; every parent is already done
    answer = Math.max(answer, best[u * 26 + c]);
    for (const v of adj[u]) {
      for (let k = 0; k < 26; k++) {
        if (best[u * 26 + k] > best[v * 26 + k]) best[v * 26 + k] = best[u * 26 + k];
      }
      if (--indeg[v] === 0) queue.push(v);
    }
  }
  return queue.length === n ? answer : -1; // unseen nodes lie on or behind a cycle
};

module.exports = { largestPathValue };
