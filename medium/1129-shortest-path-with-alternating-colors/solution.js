/**
 * @param {number} n
 * @param {number[][]} redEdges
 * @param {number[][]} blueEdges
 * @return {number[]}
 */
var shortestAlternatingPaths = function (n, redEdges, blueEdges) {
  // adj[c][u] = nodes reachable from u by an edge of color c (0 red, 1 blue).
  const adj = [0, 1].map(() => Array.from({ length: n }, () => []));
  for (const [u, v] of redEdges) adj[0][u].push(v);
  for (const [u, v] of blueEdges) adj[1][u].push(v);
  // State (node, color of the edge used to arrive); node 0 starts with both colors.
  const seen = [new Array(n).fill(false), new Array(n).fill(false)];
  seen[0][0] = seen[1][0] = true;
  const answer = new Array(n).fill(-1);
  answer[0] = 0;
  const queue = [[0, 0, 0], [0, 1, 0]]; // [node, last color, distance]
  for (let head = 0; head < queue.length; head++) {
    const [u, last, d] = queue[head];
    const nxt = 1 - last; // the next edge must have the other color
    for (const v of adj[nxt][u]) {
      if (seen[nxt][v]) continue;
      seen[nxt][v] = true;
      if (answer[v] === -1) answer[v] = d + 1; // BFS: the first arrival is the shortest
      queue.push([v, nxt, d + 1]);
    }
  }
  return answer;
};

module.exports = { shortestAlternatingPaths };
