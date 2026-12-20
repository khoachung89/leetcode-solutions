/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} restricted
 * @return {number}
 */
var reachableNodes = function (n, edges, restricted) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const blocked = new Array(n).fill(false); // restricted or already visited
  for (const r of restricted) blocked[r] = true;
  blocked[0] = true;
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    for (const v of adj[queue[head]]) {
      if (!blocked[v]) {
        blocked[v] = true;
        queue.push(v);
      }
    }
  }
  return queue.length;
};

module.exports = { reachableNodes };
