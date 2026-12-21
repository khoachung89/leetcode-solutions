/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var shortestDistanceAfterQueries = function (n, queries) {
  const adj = Array.from({ length: n }, (_, i) => (i + 1 < n ? [i + 1] : []));
  const answer = [];
  for (const [u, v] of queries) {
    adj[u].push(v);
    const dist = new Array(n).fill(-1);
    dist[0] = 0;
    const queue = [0];
    for (let head = 0; head < queue.length; head++) {
      const x = queue[head];
      if (x === n - 1) break;
      for (const y of adj[x]) {
        if (dist[y] < 0) {
          dist[y] = dist[x] + 1;
          queue.push(y);
        }
      }
    }
    answer.push(dist[n - 1]);
  }
  return answer;
};

module.exports = { shortestDistanceAfterQueries };
