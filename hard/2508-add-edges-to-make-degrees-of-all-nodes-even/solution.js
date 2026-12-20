/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var isPossible = function (n, edges) {
  const adj = Array.from({ length: n + 1 }, () => new Set());
  for (const [a, b] of edges) {
    adj[a].add(b);
    adj[b].add(a);
  }
  const odd = [];
  for (let v = 1; v <= n; v++) if (adj[v].size % 2 === 1) odd.push(v);
  const free = (a, b) => !adj[a].has(b);

  if (odd.length === 0) return true;
  if (odd.length === 2) {
    const [a, b] = odd;
    if (free(a, b)) return true;
    // route through a third node joined to neither a nor b
    for (let c = 1; c <= n; c++) {
      if (c !== a && c !== b && free(a, c) && free(b, c)) return true;
    }
    return false;
  }
  if (odd.length === 4) {
    const [a, b, c, d] = odd;
    return (free(a, b) && free(c, d)) || (free(a, c) && free(b, d)) || (free(a, d) && free(b, c));
  }
  return false;
};

module.exports = { isPossible };
